# SEO, AEO and GEO guide for heliosbenelux.nl

How every page on heliosbenelux.nl is written and built so that it is found in Google, chosen as the direct answer in search and voice results, and quoted by AI assistants (ChatGPT, Gemini, Perplexity, Copilot, Claude).

- **SEO** (Search Engine Optimisation): rank in the classic search results.
- **AEO** (Answer Engine Optimisation): be the answer shown on top of the results (featured snippet, "People also ask", voice answers, Google AI Overviews).
- **GEO** (Generative Engine Optimisation): be retrieved, trusted and cited by AI assistants that write their own answer.

The three overlap. A page that is clear, specific, well structured and easy for a machine to read does well on all three. This guide lists what that means for us, in the order a writer or developer meets it.

---

## 1. Who we write for and what they search

**Audience.** Dutch and Benelux decision makers, roughly 30 to 45 years old: CTOs, IT managers, product owners, founders and operations directors of scale-ups and SMEs. They are practical, direct and allergic to hype. They compare options before they call.

**Language.** Dutch first (root URLs), English second (`/en`). Write each language natively; never publish a literal translation.

**Search intent we serve.**

| Intent | Typical query (nl / en) | Page that answers it |
|---|---|---|
| Find a remote team with Dutch leadership | "remote ontwikkelteam met Nederlandse projectmanager" / "remote development team Dutch project manager" | Home, Werkwijze, Team op afstand |
| Compare sourcing models | "nearshore of offshore", "hybride ontwikkelteam" | Werkwijze, Inzichten |
| Get technical advice | "software architect inhuren", "cloud migratie advies" | Technisch advies |
| Do something with AI or data | "Power BI dashboard laten maken", "AI in bedrijf toepassen" | AI en data |
| Replace legacy software | "verouderde software vervangen", "legacy modernisering" | Modernisering |
| Proof | "software case study IoT", "Magento 2 migratie case" | Ons werk and each case |
| Contact / local | "softwarebedrijf Nieuwegein", "IT-partner Utrecht" | Contact |

Pick one primary query per page, two or three secondary ones, and use them naturally in the title, H1, first paragraph and at least one H2. Never stuff.

---

## 2. Page anatomy (every page)

1. **Title tag**: 50 to 60 characters, primary query first, brand last via the template (`… | Helios Benelux`).
2. **Meta description**: 140 to 160 characters, the answer to the query plus one reason to click. Not a teaser.
3. **One H1**: says what the page is, in the words people search. The keywords in the H1 are shown in orange in the banner (`titleAccent`).
4. **Answer first** (AEO/GEO): directly under the H1, a 40 to 60 word paragraph that fully answers the main question on its own: who, what, for whom, the result. AI assistants and snippets quote this paragraph; it must make sense when lifted out of the page.
5. **Scannable body**: H2s phrased as the questions people ask ("Hoe werkt een hybride team?"), short paragraphs (2 to 4 sentences), lists for steps and features, tables for comparisons.
6. **Specifics over adjectives**: numbers, names of technologies, timeframes, places. "Live binnen 3 weken" beats "snel". Every number must come from the facts sheet (`src/lib/site.ts`), never invented.
7. **FAQ block**: 3 to 6 real questions with self-contained answers of 40 to 80 words, marked up as `FAQPage`.
8. **Internal links**: every page links to at least one service, one case and the contact page, with descriptive anchor text ("bekijk de Power BI-case", not "klik hier").
9. **Clear next step**: one primary call to action.

## 3. Case studies (the strongest GEO asset)

Concrete, checkable stories are what AI assistants cite. Every case follows the same structure, so both people and machines can find each part:

| Part | Field | Rule |
|---|---|---|
| Title | `title` | Outcome or product plus sector and place, in plain words. Max ~90 characters. |
| Summary | `summary` | One or two sentences for cards and the meta description. |
| In short | `tldr` | 40 to 60 words, answer first: client type, problem, what we built, the result. Self-contained. |
| Client | `client` | Type, sector, country. No client names without written consent. |
| Challenge | `challenge` | The business problem, 2 to 4 sentences. |
| Requirements | `requirements` | What the client asked for, 3 to 6 items. |
| Solution | `solution` | What we built, 4 to 6 concrete items. |
| Results | `outcomes` | 3 to 5 results. Only claims that are in the source. |
| Technology | `tech` | Real technology names (React, .NET, Azure, Power BI). These are entities that search and AI engines understand. |
| Our role | `role` | One sentence on how Helios worked (duration, model). |
| FAQ | `faq` | 3 questions a buyer would ask about this kind of project, with self-contained answers. |

Sector, service and technology are written as consistent names across all cases (entity consistency), so the site reads as one body of expertise.

## 4. Technical SEO (built into the site)

- **Rendering**: every page is pre-rendered HTML (Next.js static generation). Content is in the HTML, not loaded by script, so every crawler and AI bot can read it.
- **Canonical and hreflang**: each page declares its canonical URL and its nl/en alternate plus `x-default` (`pageMetadata` in `src/lib/seo.ts`).
- **Sitemap and robots**: `/sitemap.xml` lists every page in both languages; `/robots.txt` allows all search and AI crawlers on production and blocks everything on staging.
- **Legacy URLs**: every old heliosbenelux.nl URL gets exactly one 301 to its new page, or a 410 when the page is truly gone (`src/lib/redirects.ts`). No redirect chains.
- **Performance**: Core Web Vitals in the green (LCP < 2.5 s, INP < 200 ms, CLS < 0.1). Images through `next/image` in WebP with explicit sizes; fonts self-hosted; no layout shift.
- **Accessibility**: semantic HTML, one H1, logical heading order, alt text on content images, visible focus, reduced-motion support. Accessible pages are easier to parse for machines too.
- **Clean URLs**: lowercase, hyphenated, language-specific slugs (`/diensten/ai-en-data`, `/en/services/ai-and-data`).

## 5. Structured data (schema.org, JSON-LD)

| Page | Schema |
|---|---|
| Every page | `Organization` / `ProfessionalService` with name, legal name, address, geo, phone, area served, `knowsAbout`, parent organisation, `sameAs` |
| Every inner page | `BreadcrumbList` |
| Service pages | `Service` (provider, area served, service type) + `FAQPage` |
| Case studies | `Article` (headline, description, about, keywords, publisher) + `FAQPage` |
| Insights | `Article` / `BlogPosting` with author and date |
| Home | `WebSite` + `FAQPage` |
| Contact | `ContactPage` with the organisation's address and contact point |

Rules: the marked-up text must be visible on the page; one `FAQPage` per page; validate with Google's Rich Results Test after every content release.

## 6. AEO checklist (direct answers)

- [ ] The main question of the page is answered in the first 60 words under the H1.
- [ ] At least two H2s are phrased as questions people actually ask.
- [ ] Definitions are given as "X is …" in one sentence ("Een hybride team is …").
- [ ] Steps are a numbered list; comparisons are a table.
- [ ] The FAQ uses natural, spoken questions (voice search) and short, complete answers.
- [ ] `FAQPage` markup matches the visible FAQ exactly.

## 7. GEO checklist (being cited by AI assistants)

- [ ] **Self-contained passages**: every section still makes sense when quoted alone. Repeat the subject ("Helios Benelux …") instead of "we" at the start of key passages.
- [ ] **Facts with context**: numbers carry their unit and source context ("210+ software-engineers in de Helios-groep").
- [ ] **Entity clarity**: company name, legal name, city (Nieuwegein), country, parent (Helios Solutions) and services are named the same way everywhere, on the site, LinkedIn and directories.
- [ ] **Evidence**: case studies with sector, technology and results; named technologies and standards (AVG/GDPR, NIS2, EU AI Act, ISO, Scrum).
- [ ] **Freshness**: insights carry a visible date; update cases and facts at least twice a year.
- [ ] **`/llms.txt`**: a plain-text map of the site for AI assistants (what Helios Benelux is, its services, cases and key pages, in both languages), generated from the same content as the site.
- [ ] **Crawler access**: `robots.txt` allows GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended and Bingbot.
- [ ] **Off-site consistency**: the same description and facts on LinkedIn, Google Business Profile, Clutch/GoodFirms and the group sites, linking back to heliosbenelux.nl.

## 8. Writing style

- Direct, calm, concrete. Short sentences. Active voice. "Je" in Dutch, "you" in English.
- No hype words (revolutionair, game-changer, cutting-edge, world-class) and no empty claims ("de beste").
- Explain jargon once, in plain words.
- One idea per paragraph. Lists for anything with three or more items.
- Dutch spelling: "AVG" for GDPR, "e-mail", "website", "app", decimals with a comma.

## 9. Measuring

- Google Search Console (both languages): impressions, clicks, queries, rich results, indexing.
- Bing Webmaster Tools (feeds Copilot and ChatGPT search).
- Monthly prompt check in ChatGPT, Perplexity, Gemini and Copilot for 10 core questions ("Welke bedrijven leveren een remote ontwikkelteam met Nederlandse projectleiding?"); record whether Helios Benelux is mentioned or cited.
- Analytics (consent-based): organic sessions, contact form starts and submissions per landing page.

## 10. Open items before launch

- The live site states different team sizes (150+ technical talents, 200+ developers; the new site uses 210+). Confirm one number in the group facts sheet and use it everywhere (PRD D10).
- KvK and VAT numbers for the footer and the `Organization` schema (D11).
- Written consent before naming any client in a case study (D3).
- Google Business Profile for the Nieuwegein office, with the same name, address and phone as the site.
