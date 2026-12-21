# Helios web monorepo

For fast local browsing without first-visit development compilation, run `pnpm preview` (or `npm.cmd run preview`) from this folder. It builds and serves the optimized site on port 3003; stop the existing server first. Use `pnpm dev:benelux` for live editing. See [navigation changes and measured results](docs/navigation-performance.md).

Security update (18 December 2026): dependencies and the lead intake were hardened, nonce CSP now requires server-rendered HTML, and automated security/browser checks are included. Read [security hardening and release requirements](docs/security-hardening.md) before deployment. The older implementation/launch notes below contain historical details; the security document supersedes their security and test-status statements.

The start of the shared Helios group web platform (PRD: `../PRD - heliosbenelux.nl website rebuild.md`).
The first app is **heliosbenelux.nl**.

```
helios-web/
├── apps/
│   └── web-heliosbenelux/      Next.js 15 (App Router, TypeScript strict)
└── packages/
    └── brand-tokens/           Design tokens per brand (Benelux theme: navy + Benelux Oranje)
```

## Run it locally

You need Node.js 20.9 or later and pnpm.

```powershell
winget install OpenJS.NodeJS.LTS      # once, then open a new terminal
corepack enable                       # provides pnpm
cd helios-web
pnpm install
pnpm dev:benelux                      # http://localhost:3003
```

Optional: copy `apps/web-heliosbenelux/.env.example` to `.env.local`. Without it:

- form submissions are printed in the terminal instead of being forwarded;
- Turnstile is off;
- analytics never load.

## Design system: light editorial

White and mist reading ground, navy ink, editorial serif headlines (Source Serif 4) over Inter text;
Montserrat only for the logo wordmark. The logo's hand colours (coral #F33E6E, amber #FDB440, blue #5E83C5)
appear only as light: slow glow backgrounds, the card spotlight, cover art. Primary actions are navy;
oranje-deep is the link and tick accent. Navy carries one feature band per page and the footer.
No Tailwind/shadcn: the 21st.dev components are ported to plain CSS in `src/components/ui/`.

| Pattern | Inspiration | Where |
| --- | --- | --- |
| Header: transparent over the hero, frosted on scroll, hides on scroll down, returns on scroll up | mind.io | `src/components/SiteHeader.tsx` |
| Mega menus with icon, description, featured case or contact card; hover intent, click, Esc, outside click | zuehlke.com | `src/components/SiteHeader.tsx` |
| Calm site-wide backdrop: two layers of logo-colour light (coral, amber, blue) turning slowly in opposite directions (120 s / 180 s) behind every page, with a fine paper grain and faint circuit traces in two corners. Every hero and the partner banner has the signature: thin PCB-style circuit traces (straight runs, 45-degree bends, pads and vias) routing out from behind the hero card or photo, drawing themselves in, with an occasional light pulse in the logo colours travelling out along a trace; faded behind the copy so text stays clean | octolane, 21st soft glow + sphere grid | `src/components/ui/SiteBackdrop.tsx`, `ui/Circuit.tsx`, `ui/background-components.tsx` |
| Pointer spotlight cards (border ring + surface tint, logo colours left to right) | 21st GlowCard | `src/components/ui/spotlight-card.tsx`, `ui/glow-pointer.tsx` |
| Editorial section heads (rule, headline left, standfirst and action right, both top-aligned) on every section, serif figures, drop cap | usepylon.com, editorial brief | `src/styles/globals.css` |
| Service slider: tabs with a 7 s progress bar, one spotlight card per service (blue / pink / yellow), arrows, swipe, keys, pause; stacks without JS | 21st Services Stack + GlowCard, gladia | `src/components/ServiceSlider.tsx`, `Mockups.tsx` |
| "Why teams start faster" as a pinned scroll stage: photos (duotone + halftone) and the six reason cards spiral out from behind the headline as you scroll (eased scroll, smootherstep), the headline hands over to the standfirst and button, card loops start on landing; static card grid on phones, with reduced motion and without JS | zaindesignstudio.com (statement section) | `src/components/Bento.tsx` |
| Work showcase: one featured case (photo, key figure, summary, tech) beside a three-project index with photo thumbnails, equal height | thoughtbot | `src/components/CaseShowcase.tsx` |
| Case index (featured case, filter chips, outcome-first cards), case page (meta block, next-case link) | thoughtbot | `src/app/[locale]/work/` |
| Insights listing with topic filter, article page with reading progress | simform | `src/app/[locale]/insights/` |
| Contact: "what happens next" as one row of three steps, then two equal-height columns (message form; call-back form with office details) | simform | `src/app/[locale]/contact/page.tsx` |
| Footer: one navy block (slim CTA row, logo + services / company / contact columns, a line sketch of the hybrid model (canal houses in Nieuwegein, a turning windmill, a flight path to a globe for the remote team) that draws itself in, single bottom bar with legal links and group brands) | 21st footers | `src/components/Footer.tsx` |
| Sunrise banner on every page: navy dawn, copy centred, keywords in the H1 in orange (`titleAccent` in the dictionary, or picked automatically for cases and articles), a rising sun with glowing rings, orbits and a horizon flare below, dissolving into the page; the page photo (or the homepage Let's Talk card) sits on the horizon. Header turns light while over it | reflect.app | `src/components/SunHero.tsx` (used by `PageHero.tsx`, `MediaHero.tsx`), `src/content/dictionary.ts` |
| "Why it is faster" page: the bento plus a comparison table (hiring yourself / classic outsourcing / Helios Benelux) that stacks into cards on phones; the approach page links to it and the other How-we-work pages with photo cards | | `src/app/[locale]/faster/page.tsx`, `approach/page.tsx` |
| Space-fillers with a job: drawn office map on the contact page (pin, route from Utrecht, A2/A12/A27), three-step revenue flow in the partner band, "In this article" contents list beside articles, full-width group-case band closing the work index | | `src/components/OfficeMap.tsx`, `partner/techbuddy/page.tsx`, `insights/[slug]/page.tsx` |
| Reveal on scroll, count-up figures, parallax (data attributes) | | `src/components/Motion.tsx` |

Motion rules: content is visible without JavaScript (hidden start states only apply under `html.js`), and
`prefers-reduced-motion` removes drift, loops and travel while keeping state changes.

Design skills used for this pass are installed in `../.claude/skills/` (frontend-design, impeccable,
interaction-design, apple-design, refine-taste with its extract-taste dependency).

## What is built (PRD v0.2)

| Area | Where |
| --- | --- |
| Dutch at the root, English under `/en`, localised paths (`/ons-werk` ↔ `/en/our-work`, `/inzichten` ↔ `/en/insights`), hreflang, language switcher | `src/lib/i18n.ts`, `src/middleware.ts`, `src/components/LanguageSwitcher.tsx` |
| Benelux colour theme and tokens | `packages/brand-tokens/`, `src/styles/globals.css` |
| Homepage (short overview): sunrise hero with centred headline and the Let's Talk card on the horizon, proof strip, services slider, bento, Ons werk, insights with photos, partner teaser; each block links to its own page | `src/app/[locale]/page.tsx` |
| Team-builder (3 steps, counters, live team summary and expected start date) | `src/components/forms/TeamBuilder.tsx` |
| Contact (one form with intent chips, callback form, office details) | `src/app/[locale]/contact/page.tsx` |
| HS TechBuddy / channel-partner page with a working sign-up form | `src/app/[locale]/partner/techbuddy/page.tsx` |
| 25 case studies in Dutch and English covering all 29 stories of the old site (e-commerce and telematics stories merged), each with an answer-first "In short", requirements, solution, results, role, technology and FAQ | `src/content/cases/batch-*.ts`, `src/content/case-types.ts`, `src/app/[locale]/work/` |
| SEO, AEO and GEO: guide, FAQ blocks with FAQPage markup (home, services, approach, contact, every case), Organization/ProfessionalService, WebSite, Service and Article schema, `/llms.txt`, AI crawlers allowed in robots.txt; full content document generated with `pnpm content:doc` | `docs/seo-aeo-geo-guide.md`, `docs/content/heliosbenelux-content.md`, `src/content/faq.ts`, `src/components/FaqSection.tsx`, `src/lib/seo.ts`, `src/app/llms.txt/route.ts` |
| Insights: 4 sample articles in Dutch and English (noindex until reviewed) | `src/content/insights.ts`, `src/app/[locale]/insights/` |
| Legacy URL plan: every old case URL 301s to its own (or merged) story on the new site; /contact-us-copy and the 77 empty archives return 410 | `src/lib/redirects.ts` |
| Lead API with validation, honeypot, Turnstile and forwarding to platform-api | `src/app/api/leads/route.ts` |
| Opt-in consent; GTM loads only after "accept" | `src/components/ConsentBanner.tsx` |
| Sitemap with hreflang, robots, Organization and Breadcrumb JSON-LD, security headers | `src/app/sitemap.ts`, `src/app/robots.ts`, `src/lib/seo.ts`, `next.config.ts` |

## Must be resolved before launch

| # | Item | File |
| --- | --- | --- |
| D10 | Replace the proof-strip numbers (17+, 210+, 9) with values from the group facts sheet | `src/lib/site.ts` |
| D11 | Confirm the address, phone and email (`info@heliosbenelux.nl` is a placeholder), and add KvK and VAT numbers | `src/lib/site.ts` |
| D8 | Native Dutch review of all copy | `src/content/dictionary.ts`, `src/content/cases.ts` |
| D3 | Client consent before naming any client; stories are anonymised for now | `src/content/cases.ts` |
| FR-C1 | Confirm the "we reply within one working day" promise | `src/content/dictionary.ts` |
| FR-L1 | Legal text for privacy, cookies and terms (pages are noindex drafts) | `src/components/LegalPage.tsx` |
| S6 | Real canonical URLs on heliossolutions.co for the 8 duplicate stories and the telematics story | `src/lib/site.ts` (`groupCaseUrl`) |
| FR-CS7 | Write the 3 draft stories (IoT concrete, compliance platform, Dutch e-commerce and Magento); their old URLs point to /ons-werk until then | `src/content/cases.ts` |
| Logo | Replace the placeholder sun drawing with the redrawn SVG from the vector originals | `src/components/Logo.tsx`, `src/app/icon.svg` |
| D2 | Buyer preference test for navy + Benelux Oranje in NL, BE and LU | PRD 9.2 |
| Insights | The 4 articles are sample copy written for the redesign. Review or replace them, then set `reviewed: true`; only then do they get indexed and join the sitemap | `src/content/insights.ts` |
| Imagery | Case covers, page heroes and insights use Unsplash stock photos (free licence). The case photos are illustrative, not of the actual projects; swap in own photography or client-approved screenshots when available | `src/content/media.ts`, `src/components/CaseCard.tsx` |
| Logo files | The mark is cut from a 259 x 49 px PNG and looks soft on high-density screens; the wordmark is live text. Replace with the vector (SVG) logo, incl. favicon | `public/brand/`, `src/app/icon.png`, `src/components/Logo.tsx` |
| Comparison table | The figures on the why-faster page ("3 to 6 months" hiring yourself, "4 to 8 weeks" classic outsourcing) are indicative; sales to confirm | `src/content/dictionary.ts` (`fasterPage`) |
| Bento | Confirm the bento claims (start within 3 weeks, you choose the engineers, scale per sprint, Nieuwegein or online) | `src/content/dictionary.ts` (`bento`) |

## Not yet started (later PRD phases)

- Moving tokens to Style Dictionary and components into shared `packages/ui`; Tailwind v4 (PRD section 11). This first build uses plain CSS on the same CSS variables, so the move is mechanical.
- MDX content via `content-sdk` (content is typed TypeScript for now), then the content hub.
- Additional accessibility/Lighthouse automation and Cloudflare/AWS infrastructure. Security regression tests, Playwright form/failure-path checks, and a GitHub verification workflow now exist; see `docs/security-hardening.md`.
- P2 pages: the local AI & data services page. (The "Ons werk" industry filter now exists.)
