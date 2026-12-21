import { createHash } from "node:crypto";
import { legalPolicies, policyReady } from "@/content/legal";
import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/leads";
import { allowedLeadOrigins, leadConfigurationErrors, LeadRateLimiter, readLimitedBody, RequestBodyError, sameLeadOrigin, trustedClientIp } from "@/lib/lead-security";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
const BRAND = "heliosbenelux";
const UPSTREAM_TIMEOUT_MS = 8_000;
const limiter = new LeadRateLimiter();
const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: { "cache-control": "no-store", ...(status === 429 ? { "retry-after": "600" } : {}) } });

async function verifyTurnstile(token: string | undefined, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return process.env.NODE_ENV !== "production";
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip !== "unknown") body.set("remoteip", ip);
  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST", body, redirect: "error", signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });
    const data = await response.json() as { success?: boolean; hostname?: string; action?: string };
    const hosts = new Set([...allowedLeadOrigins()].map((origin) => new URL(origin).hostname));
    return response.ok && data.success === true && data.action === "lead" && !!data.hostname && hosts.has(data.hostname);
  } catch { return false; }
}

export async function POST(request: Request) {
  if (!sameLeadOrigin(request)) return json({ error: "forbidden" }, 403);
  if (request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() !== "application/json") return json({ error: "unsupported_media_type" }, 415);
  const declared = Number(request.headers.get("content-length") ?? 0);
  if (!Number.isFinite(declared) || declared < 0 || declared > 20_000) return json({ error: "payload_too_large" }, 413);
  const ip = trustedClientIp(request);
  if (limiter.limited(ip)) return json({ error: "rate_limited" }, 429);

  let input: unknown;
  try { input = JSON.parse(await readLimitedBody(request)); }
  catch (error) {
    const status = error instanceof RequestBodyError ? error.status : 400;
    return json({ error: status === 413 ? "payload_too_large" : status === 408 ? "request_timeout" : "invalid" }, status);
  }
  const parsed = leadSchema.safeParse(input);
  if (!parsed.success) return json({ error: "invalid", issues: parsed.error.issues.map((issue) => issue.path.join(".")) }, 400);
  const { hp, turnstileToken, submissionId, form, ...lead } = parsed.data;
  if (hp) return json({ ok: true });

  const configurationErrors = leadConfigurationErrors();
  if (process.env.NODE_ENV === "production" && (!policyReady(legalPolicies.privacy) || legalPolicies.privacy.version !== process.env.LEAD_CONSENT_VERSION)) configurationErrors.push("approved privacy policy matching LEAD_CONSENT_VERSION");
  if (configurationErrors.length) {
    console.error("[leads] incomplete production configuration:", configurationErrors.join(", "));
    return json({ error: "not_configured" }, 503);
  }
  if (!(await verifyTurnstile(turnstileToken, ip))) return json({ error: "bot_check_failed" }, 403);

  // Stable across retries, bound to validated content, independent of single-use bot tokens.
  const idempotencyKey = createHash("sha256").update(JSON.stringify({ submissionId, form, ...lead })).digest("hex");
  const record = {
    brand: BRAND, ...lead,
    consentRecord: { given: true, at: new Date().toISOString(), text: process.env.LEAD_CONSENT_VERSION ?? "development-only" },
    userAgent: (request.headers.get("user-agent") ?? "").slice(0, 300),
  };
  const apiUrl = process.env.PLATFORM_API_URL;
  if (!apiUrl) {
    console.info("[leads] development submission, not forwarded:", { form, intent: lead.intent });
    return json({ ok: true, dev: true });
  }
  try {
    const response = await fetch(`${apiUrl.replace(/\/$/, "")}/api/v1/brands/${BRAND}/leads`, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${process.env.PLATFORM_API_TOKEN ?? ""}`, "idempotency-key": idempotencyKey },
      body: JSON.stringify(record), redirect: "error", signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });
    if (!response.ok) {
      console.error(`[leads] upstream status=${response.status} intent=${lead.intent}`);
      return json({ error: "upstream" }, 502);
    }
    return json({ ok: true });
  } catch {
    console.error(`[leads] upstream unavailable intent=${lead.intent}`);
    return json({ error: "upstream" }, 502);
  }
}
