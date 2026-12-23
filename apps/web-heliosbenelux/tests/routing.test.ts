import assert from "node:assert/strict";
import { test } from "node:test";
import { NextRequest } from "next/server";
import { canonicalPublicPath, currentPublicPath, internalPath, localePath, locales, parsePublicPath, routes, serviceKeys, switchLocalePath, type RouteKey } from "../src/lib/i18n";
import { caseForLegacySlug, publishedCases } from "../src/content/cases";
import { publishedInsights } from "../src/content/insights";
import { legacyRedirects } from "../src/lib/redirects";
import { middleware } from "../src/middleware";

test("all public page variants round-trip, switch languages, and are already canonical", () => {
  for (const locale of locales) for (const key of Object.keys(routes) as RouteKey[]) {
    const restSets = key === "services" ? [[], ...serviceKeys.map((s) => [s])]
      : key === "work" ? [[], ...publishedCases.map((c) => [c.slug])]
      : key === "insights" ? [[], ...publishedInsights.map((a) => [a.slug])]
      : key === "partner" ? [["techbuddy"]] : [[]];
    for (const rest of restSets) {
      const url = localePath(locale, key, ...rest);
      const parsed = parsePublicPath(url);
      assert.deepEqual(parsed, { locale, key, rest });
      assert.equal(canonicalPublicPath(url), url);
      assert.equal(currentPublicPath(internalPath(parsed)), url);
      for (const other of locales) assert.equal(switchLocalePath(switchLocalePath(url, other), locale), url);
    }
  }
});

test("internal and translated aliases redirect straight to the canonical destination", () => {
  const samples = {
    "/nl/services/team": "/diensten/team-op-afstand",
    "/en/services/team": "/en/services/remote-team",
    "/en/diensten/team-op-afstand": "/en/services/remote-team",
    "/services/remote-team": "/diensten/team-op-afstand",
    "/nl/terms": "/voorwaarden",
    "/en/work": "/en/our-work",
    "/work": "/ons-werk",
    "/en/builder": "/en/build-your-team",
    "/partner": "/partner/techbuddy",
    "/en/partner": "/en/partner/techbuddy",
    "/nl/CONTACT-US/": "/contact",
  };
  for (const [source, destination] of Object.entries(samples)) {
    const response = middleware(new NextRequest(`https://site.test${source}?intent=ai&utm_source=test`));
    assert.equal(response.status, 301, source);
    const target = new URL(response.headers.get("location")!);
    assert.equal(target.pathname, destination, source);
    assert.equal(target.search, "?intent=ai&utm_source=test");
    assert.equal(middleware(new NextRequest(target)).status, 200, `Redirect chain: ${source}`);
  }
});

test("lightweight legacy redirects exactly match the authored cases", () => {
  for (const [source, target] of Object.entries(legacyRedirects)) {
    if (!source.startsWith("/casestudy/")) continue;
    const story = caseForLegacySlug(source.slice("/casestudy/".length));
    assert.ok(story, source);
    assert.equal(target, localePath("nl", "work", story.slug), source);
  }
});

test("unknown routes are not redirected to real pages; retired routes remain 410", () => {
  for (const url of ["/en/not-real", "/not-real", "/en/missing.page", "/en/services/not-real"]) {
    const response = middleware(new NextRequest("https://site.test" + url));
    assert.equal(response.headers.get("location"), null);
    assert.ok(response.headers.get("x-middleware-rewrite")?.includes("_unknown"));
  }
  for (const url of ["/nl/contact-us-copy", "/CS-TECHNOLOGIES/react/", "/casestudies/category"]) assert.equal(middleware(new NextRequest("https://site.test" + url)).status, 410);
});
