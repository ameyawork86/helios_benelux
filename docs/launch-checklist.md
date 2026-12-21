# heliosbenelux.nl: launch checklist

Update: [security-hardening.md](security-hardening.md) supersedes the older security/build/test assertions below. Run `pnpm check:release` before deployment. HTML now uses per-request CSP nonces, production lead intake requires approved privacy text and full configuration, unreviewed articles are not published, and production indexing is opt-in.

Status of the production-readiness audit (December 2026). Section 1 is verified in the code. Section 2 needs
people or accounts outside the code base. Do not switch DNS until section 2 is done.

## 1. Done and verified

| Area | What was checked or fixed |
|---|---|
| Build | `tsc --noEmit` passes, including with `--noUnusedLocals --noUnusedParameters`. `next build` passes: 101 static pages, `/api/leads` dynamic. |
| Dead code | Removed the unused GlowBackground hero and soft variants, the Circuit hero variant, `heroPhoto`, `groupCaseUrl`, unused dictionary keys (`hero.chip`, `chipNote`, `notFound`), and about 150 lines of CSS that no page used (`.pill`, `glow-bg--frame`, halo, sphere). |
| Lead API | Same-origin check (403), JSON only (415), body size measured rather than trusted from the header (413), at most 5 posts per IP per 10 minutes per instance (429), zod validation (400), honeypot answered with a fake success, Turnstile, 8-second timeouts on outbound calls, `no-store` responses. In production it never drops a lead silently: it returns 503 if `PLATFORM_API_URL` is missing. |
| Forms | Turnstile tokens are single-use. After a failed submit the widget now reloads, so a retry is no longer wrongly rejected as a bot. |
| Headers | HSTS (preload), nosniff, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy; no `X-Powered-By`. |
| SEO | All 74 sitemap URLs have a unique title of 61 characters or less, a description of 70–160 characters, one H1, a canonical and nl/en/x-default hreflang. Case pages use short search titles (`src/content/cases/seo-titles.ts`); the H1 keeps the full title. |
| Social | Open Graph and X cards on every page, with a 1200×630 image per language (`/og-nl.png`, `/og-en.png`) rendered at build time. |
| AEO/GEO | FAQPage, Service, Article, BreadcrumbList, Organization and WebSite JSON-LD; `/llms.txt`; robots.txt names the AI crawlers. Staging hosts disallow everything. |
| Legacy URLs | 29 old case URLs return 301 to their new or merged page. `/casestudies/*`, `/cs-technologies/*` and `/contact-us-copy` return 410. `/nl/*` returns 301 to the root. |
| Accessibility | The keyboard focus ring is orange on the dark banner and the header over it (it was navy on navy, so invisible). Every image has alt text; skip link; reduced-motion support covers the sun, FAQ and circuit animations. |
| Performance | On phones (560 px wide or less) the sun's slow rotations stop and the corona blur is lighter; the outer orbit is hidden. All animations use transform or opacity only. No horizontal overflow at 390 px. |

## 2. Needs you before launch

| # | Item | Why it matters | Owner |
|---|---|---|---|
| 1 | Confirm the figures marked `verified: false` in `src/lib/site.ts`: 17+ years, 210+ engineers, 9 countries, 7% TechBuddy share, phone, e-mail and address. Also the client figures in the telematics case. | Unverified claims are a legal and trust risk, and AI assistants will quote them. | Management |
| 2 | Add the KvK and VAT numbers to `src/lib/site.ts`. | Required on Dutch business websites; also strengthens the Organization data. | Finance |
| 3 | Get written consent from clients named or recognisable in the case studies. | Confidentiality. | Account managers |
| 4 | Have a native Dutch editor review the Dutch copy (`docs/content/heliosbenelux-content.md`). | Tone for a Dutch 30–45 audience. | Marketing |
| 5 | Provide the logo as SVG, or as a PNG of at least 512×512 px. The only mark is 49×49 px. | Google needs at least 112×112 px for the Organization logo; it also gives a sharp favicon and Apple touch icon. | Design |
| 6 | Set production env vars: `NEXT_PUBLIC_SITE_URL`, `PLATFORM_API_URL`, `PLATFORM_API_TOKEN`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_GTM_ID`. | Without the platform API, leads return 503. Without Turnstile, only the honeypot and rate limit protect the forms. | DevOps |
| 7 | Add a Content-Security-Policy with nonces at the edge (planned in `next.config.ts`). Allow GTM, Turnstile (`challenges.cloudflare.com`) and `images.unsplash.com`. | Defence in depth against script injection. | DevOps |
| 8 | Add a rate-limit rule for `POST /api/leads` at Cloudflare. | The built-in limit is per server instance only. | DevOps |
| 9 | Legal texts: privacy statement, cookie policy and terms are drafts (noindex); the consent text id is still `v0`. | GDPR. | Legal |
| 10 | Replace the Unsplash stock photos with your own photography where possible. | Credibility; one less external host. | Marketing |
| 11 | After going live: run Google's Rich Results Test on the home page, one service page and one case page; submit the sitemap in Search Console and Bing Webmaster Tools; check the social image with the LinkedIn Post Inspector. | Confirms structured data and previews in the real tools. | Marketing |
| 12 | Put the code under version control (`git init`, private repository) before further changes. | There is no history or rollback at the moment. | Development |
