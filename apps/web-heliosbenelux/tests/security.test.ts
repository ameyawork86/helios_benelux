import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test, mock } from "node:test";
import { NextRequest } from "next/server";
import { leadSchema } from "../src/lib/leads";
import { LeadRateLimiter, readLimitedBody, RequestBodyError, sameLeadOrigin, trustedClientIp, leadConfigurationErrors } from "../src/lib/lead-security";
import { middleware } from "../src/middleware";
import { POST } from "../src/app/api/leads/route";
import { legalPolicies } from "../src/content/legal";

const production = { ...process.env, NODE_ENV: "production" as const, NEXT_PUBLIC_SITE_URL: "https://site.test", LEAD_ALLOWED_ORIGINS: "", LEAD_TRUSTED_PROXY: "none" };
const contact = () => ({ form: "contact" as const, intent: "general" as const, submissionId: randomUUID(), locale: "en" as const, name: "Synthetic Test", email: "synthetic@example.invalid", consent: true as const, pagePath: "/en/contact" });

test("origin authorization ignores spoofed Host and forwarding headers", () => {
  const request = (origin?: string) => new Request("https://internal.invalid/api/leads", { headers: { ...(origin ? { origin } : {}), host: "attacker.test", "x-forwarded-host": "attacker.test" } });
  assert.equal(sameLeadOrigin(request("https://site.test"), production), true);
  for (const origin of [undefined, "null", "https://attacker.test", "https://site.test.evil.test", "http://site.test", "https://site.test:444"]) assert.equal(sameLeadOrigin(request(origin), production), false);
  assert.equal(sameLeadOrigin(request("https://preview.test"), { ...production, LEAD_ALLOWED_ORIGINS: "https://preview.test" }), true);
  assert.equal(sameLeadOrigin(request("https://preview.test"), { ...production, LEAD_ALLOWED_ORIGINS: "https://preview.test/path" }), false);
});

test("forwarded addresses require explicit trust and valid IP syntax", () => {
  const r = new Request("https://site.test/api/leads", { headers: { "cf-connecting-ip": "203.0.113.1", "x-forwarded-for": "198.51.100.1, 10.0.0.1" } });
  assert.equal(trustedClientIp(r, production), "unknown");
  assert.equal(trustedClientIp(r, { ...production, LEAD_TRUSTED_PROXY: "cloudflare" }), "203.0.113.1");
  assert.equal(trustedClientIp(r, { ...production, LEAD_TRUSTED_PROXY: "forwarded" }), "198.51.100.1");
  assert.equal(trustedClientIp(new Request(r.url, { headers: { "cf-connecting-ip": "not-an-ip" } }), { ...production, LEAD_TRUSTED_PROXY: "cloudflare" }), "unknown");
});

test("rate buckets cannot grow on rejected attempts or exceed capacity", () => {
  const limiter = new LeadRateLimiter(2, 100, 2);
  assert.equal(limiter.limited("one", 0), false);
  assert.equal(limiter.limited("one", 1), false);
  for (let n = 0; n < 10_000; n++) assert.equal(limiter.limited("one", 2), true);
  assert.equal(limiter.limited("two", 2), false);
  assert.equal(limiter.limited("three", 3), true);
  assert.equal(limiter.size, 2);
  assert.equal(limiter.limited("three", 103), false);
  assert.equal(limiter.size, 1);
});

function streamedRequest(stream: ReadableStream<Uint8Array>) {
  return new Request("https://site.test/api/leads", { method: "POST", body: stream, duplex: "half" } as RequestInit & { duplex: string });
}

test("streaming body limits cancel oversized bodies without Content-Length", async () => {
  let cancelled = false;
  const stream = new ReadableStream<Uint8Array>({ pull(controller) { controller.enqueue(new Uint8Array(12_000)); }, cancel() { cancelled = true; } });
  await assert.rejects(readLimitedBody(streamedRequest(stream)), (e: unknown) => e instanceof RequestBodyError && e.status === 413);
  assert.equal(cancelled, true);
  const utf8 = new TextEncoder().encode('{"text":"é"}');
  assert.equal(await readLimitedBody(new Request("https://site.test", { method: "POST", body: utf8 })), '{"text":"é"}');
});

test("a stalled request body times out", async () => {
  await assert.rejects(readLimitedBody(streamedRequest(new ReadableStream()), 20_000, 10), (e: unknown) => e instanceof RequestBodyError && e.status === 408);
});

test("production configuration fails closed", () => {
  const missing = leadConfigurationErrors({ ...production, PLATFORM_API_URL: "", PLATFORM_API_TOKEN: "", NEXT_PUBLIC_TURNSTILE_SITE_KEY: "", TURNSTILE_SECRET_KEY: "", LEAD_CONSENT_VERSION: "" });
  for (const key of ["PLATFORM_API_URL", "PLATFORM_API_TOKEN", "NEXT_PUBLIC_TURNSTILE_SITE_KEY", "TURNSTILE_SECRET_KEY", "LEAD_CONSENT_VERSION"]) assert.ok(missing.includes(key));
  const configured = { ...production, PLATFORM_API_URL: "https://leads.test", PLATFORM_API_TOKEN: "fake", NEXT_PUBLIC_TURNSTILE_SITE_KEY: "fake", TURNSTILE_SECRET_KEY: "fake", LEAD_CONSENT_VERSION: "privacy-2026-12-18-v1" };
  assert.deepEqual(leadConfigurationErrors(configured), []);
  assert.ok(leadConfigurationErrors({ ...configured, PLATFORM_API_URL: "http://leads.test" }).includes("PLATFORM_API_URL"));
  assert.ok(leadConfigurationErrors({ ...configured, LEAD_CONSENT_VERSION: "privacy-policy-v0" }).includes("LEAD_CONSENT_VERSION"));
});

test("form schemas enforce structured requirements and retain contact intent chips", () => {
  assert.equal(leadSchema.safeParse(contact()).success, true);
  assert.equal(leadSchema.safeParse({ ...contact(), intent: "team" }).success, true);
  for (const payload of [
    { ...contact(), consent: false }, { ...contact(), submissionId: "not-a-uuid" },
    { ...contact(), name: "x".repeat(121) }, { ...contact(), website: "javascript:alert(1)" },
    { ...contact(), details: { arbitrary: "value" } }, { ...contact(), unexpected: true },
    { ...contact(), form: "callback", intent: "callback", details: {} },
    { ...contact(), form: "builder", intent: "team", details: {} },
    { ...contact(), form: "partner", intent: "partner", details: { partnerRole: "unknown" } },
  ]) assert.equal(leadSchema.safeParse(payload).success, false);
  const callback = { ...contact(), form: "callback", intent: "callback", phone: "+31 600000000", details: { preferredSlot: "09:00 – 10:00", timezone: "Europe/Amsterdam" } };
  assert.equal(leadSchema.safeParse(callback).success, true);
  const team = { ...contact(), form: "builder", intent: "team", details: { team: [{ role: "backend", count: 2, skills: "TypeScript" }], totalPeople: 2, start: "asap", mode: "remote", expectedStart: "2027-01-08" } };
  assert.equal(leadSchema.safeParse(team).success, true);
  assert.equal(leadSchema.safeParse({ ...team, details: { ...team.details, totalPeople: 3 } }).success, false);
  assert.equal(leadSchema.safeParse({ ...team, details: { ...team.details, team: Array(9).fill(team.details.team[0]), totalPeople: 18 } }).success, false);
});

test("redirects normalize once and preserve campaign parameters", () => {
  for (const [input, expected] of [["/nl/CONTACT-US/?utm_source=test", "/contact?utm_source=test"], ["/nl/partner", "/partner/techbuddy"]]) {
    const response = middleware(new NextRequest("https://site.test" + input));
    assert.equal(response.status, 301);
    const location = new URL(response.headers.get("location")!);
    assert.equal(location.pathname + location.search, expected);
  }
});

test("HTML policies have unpredictable nonces and cannot use injected nonce headers", () => {
  const response = () => middleware(new NextRequest("https://site.test/", { headers: { "x-nonce": "injected" } }));
  const first = response(), second = response();
  const csp = first.headers.get("content-security-policy")!;
  assert.ok(csp.includes("'strict-dynamic'"));
  assert.ok(csp.includes("form-action 'self'"));
  assert.ok(!csp.includes("injected"));
  assert.notEqual(csp, second.headers.get("content-security-policy"));
  assert.equal(first.headers.get("cache-control"), "private, no-store");
});

test("lead API rejects forgery/config gaps and validates Turnstile before stable-key forwarding", async (t) => {
  const saved = { ...process.env };
  const savedPrivacy = structuredClone(legalPolicies.privacy);
  Object.assign(legalPolicies.privacy, { approved: true, version: "privacy-2026-12-18-v1", sections: Object.fromEntries(["nl", "en", "fr", "de"].map((l) => [l, [{ heading: "Synthetic test", paragraphs: ["Test fixture only"] }]])) as typeof legalPolicies.privacy.sections });
  Object.assign(process.env, production, { LEAD_TRUSTED_PROXY: "forwarded", PLATFORM_API_URL: "https://upstream.test", PLATFORM_API_TOKEN: "fake-test-token", NEXT_PUBLIC_TURNSTILE_SITE_KEY: "fake-site-key", TURNSTILE_SECRET_KEY: "fake-secret", LEAD_CONSENT_VERSION: "privacy-2026-12-18-v1" });
  let ip = 1;
  let challenge = { success: true, hostname: "site.test", action: "lead" };
  let upstreamStatus = 200;
  const forwarded: RequestInit[] = [];
  const stub = mock.method(globalThis, "fetch", async (input: string | URL | Request, options?: RequestInit) => {
    if (String(input).includes("siteverify")) return Response.json(challenge);
    forwarded.push(options!);
    return new Response("{}", { status: upstreamStatus });
  });
  const send = (body: unknown, headers: Record<string, string> = {}) => POST(new Request("https://site.test/api/leads", { method: "POST", headers: { origin: "https://site.test", "content-type": "application/json", "x-forwarded-for": `203.0.113.${ip++}`, ...headers }, body: JSON.stringify(body) }));
  try {
    await t.test("host spoofing cannot authorize another origin", async () => assert.equal((await send(contact(), { origin: "https://attacker.test", host: "attacker.test", "x-forwarded-host": "attacker.test" })).status, 403));
    await t.test("URL-encoded fallback does not accept a lead", async () => assert.equal((await send(contact(), { "content-type": "application/x-www-form-urlencoded" })).status, 415));
    await t.test("missing production secret rejects instead of bypassing bot protection", async () => {
      process.env.TURNSTILE_SECRET_KEY = "";
      assert.equal((await send(contact())).status, 503);
      process.env.TURNSTILE_SECRET_KEY = "fake-secret";
    });
    await t.test("unapproved privacy text prevents production collection", async () => {
      legalPolicies.privacy.approved = false;
      assert.equal((await send(contact())).status, 503);
      legalPolicies.privacy.approved = true;
    });
    await t.test("wrong challenge host/action and failed challenges reject", async () => {
      for (const value of [{ success: true, hostname: "evil.test", action: "lead" }, { success: true, hostname: "site.test", action: "other" }, { success: false, hostname: "site.test", action: "lead" }]) {
        challenge = value;
        assert.equal((await send({ ...contact(), turnstileToken: "fake" })).status, 403);
      }
      challenge = { success: true, hostname: "site.test", action: "lead" };
    });
    await t.test("identical retries share a key, changed content does not", async () => {
      const payload = { ...contact(), turnstileToken: "fake" };
      assert.equal((await send(payload)).status, 200);
      assert.equal((await send({ ...payload, turnstileToken: "fresh-token" })).status, 200);
      assert.equal((await send({ ...payload, message: "Changed content" })).status, 200);
      const keys = forwarded.map((o) => (o.headers as Record<string, string>)["idempotency-key"]);
      assert.equal(keys[0], keys[1]); assert.notEqual(keys[1], keys[2]);
      assert.ok(forwarded.every((o) => o.redirect === "error"));
      const record = JSON.parse(forwarded[0].body as string);
      assert.equal(record.consentRecord.text, "privacy-2026-12-18-v1");
      assert.equal(record.turnstileToken, undefined);
      assert.equal(record.hp, undefined);
    });
    await t.test("upstream failures are surfaced without success", async () => {
      upstreamStatus = 500;
      assert.equal((await send({ ...contact(), turnstileToken: "fake" })).status, 502);
    });
  } finally {
    stub.mock.restore();
    Object.assign(legalPolicies.privacy, savedPrivacy);
    for (const key of Object.keys(process.env)) if (!(key in saved)) delete process.env[key];
    Object.assign(process.env, saved);
  }
});
