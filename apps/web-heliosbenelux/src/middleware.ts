import { NextResponse, type NextRequest } from "next/server";
import { canonicalPublicPath, defaultLocale, internalPath, parsePublicPath } from "@/lib/i18n";
import { goneHtml, isGone, legacyRedirects } from "@/lib/redirects";
import { contentSecurityPolicy } from "@/lib/csp";

/**
 * Order matters (PRD 6.3, FR-G10):
 * 1. Normalise (lowercase, strip trailing slash) so every legacy variant hits one rule.
 * 2. 410 for retired URLs.
 * 3. One 301 for legacy URLs (never chained).
 * 4. 301 for /nl/* (Dutch lives at the root) and for non-normalised paths.
 * 5. Rewrite public localised paths to internal /[locale]/[routeKey] routes.
 */
export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  let normalised = pathname.toLowerCase();
  if (normalised.length > 1) normalised = normalised.replace(/\/+$/, "") || "/";
  // Resolve combined locale/legacy/case/slash variants before emitting one redirect.
  while (normalised === `/${defaultLocale}` || normalised.startsWith(`/${defaultLocale}/`)) {
    normalised = normalised.slice(defaultLocale.length + 1) || "/";
  }

  if (isGone(normalised)) {
    return new NextResponse(goneHtml, {
      status: 410,
      headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" },
    });
  }

  const target = canonicalPublicPath(Object.hasOwn(legacyRedirects, normalised) ? legacyRedirects[normalised] : normalised);
  if (target !== pathname) {
    const redirect = new URL(request.url);
    redirect.pathname = target;
    redirect.search = search;
    return NextResponse.redirect(redirect, 301);
  }

  const url = request.nextUrl.clone();
  url.pathname = internalPath(parsePublicPath(normalised));
  const nonce = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(24))));
  const csp = contentSecurityPolicy(nonce, process.env.NODE_ENV !== "production");
  const headers = new Headers(request.headers);
  headers.set("x-nonce", nonce);
  headers.set("content-security-policy", csp);
  const response = NextResponse.rewrite(url, { request: { headers } });
  response.headers.set("content-security-policy", csp);
  response.headers.set("cache-control", "private, no-store");
  return response;
}

export const config = {
  // Only real asset/API namespaces bypass routing. Unknown dotted URLs still get the localised 404.
  matcher: ["/((?!api/|api$|_next/|brand/|icon\\.png$|og-(?:nl|en|fr|de)\\.png$|robots\\.txt$|sitemap\\.xml$|llms\\.txt$).*)"],
};
