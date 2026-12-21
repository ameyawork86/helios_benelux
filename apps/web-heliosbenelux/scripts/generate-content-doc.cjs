/**
 * Generates docs/content/heliosbenelux-content.md: every page of the new heliosbenelux.nl with its
 * SEO, AEO and GEO elements (URL, title tag, meta description, H1 keywords, answer-first text,
 * sections, FAQ, schema) and the full copy in Dutch and English, straight from the site's content
 * files. Run after any content change:  pnpm content:doc
 *
 * Loads the TypeScript content modules with the TypeScript compiler (no extra dependencies).
 */
const fs = require("fs");
const path = require("path");
const Module = require("module");
const ts = require("typescript");

const app = path.resolve(__dirname, "..");
const src = path.join(app, "src");
const out = path.resolve(app, "../../docs/content/heliosbenelux-content.md");

// --- load .ts files with "@/..." imports ---
const resolve = Module._resolveFilename;
Module._resolveFilename = function (request, parent, ...rest) {
  if (request.startsWith("@/")) request = path.join(src, request.slice(2));
  return resolve.call(this, request, parent, ...rest);
};
require.extensions[".ts"] = (module, filename) => {
  const code = fs.readFileSync(filename, "utf8");
  const { outputText } = ts.transpileModule(code, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
    fileName: filename,
  });
  module._compile(outputText, filename);
};

process.env.NEXT_PUBLIC_SITE_URL = "https://www.heliosbenelux.nl";
const { getDictionary } = require(path.join(src, "content/dictionary.ts"));
const { publishedCases } = require(path.join(src, "content/cases.ts"));
const { faqs } = require(path.join(src, "content/faq.ts"));
const { caseSeoTitles } = require(path.join(src, "content/cases/seo-titles.ts"));
const { sortedInsights } = require(path.join(src, "content/insights.ts"));
const { localePath, serviceKeys } = require(path.join(src, "lib/i18n.ts"));
const { legacyRedirects } = require(path.join(src, "lib/redirects.ts"));
const { company, facts, siteUrl } = require(path.join(src, "lib/site.ts"));

const nl = getDictionary("nl");
const en = getDictionary("en");
const L = ["nl", "en"];
const dict = { nl, en };
const url = (p) => `${siteUrl}${p}`;
const lines = [];
const w = (s = "") => lines.push(s);
const words = (s) => s.trim().split(/\s+/).length;

/** Renders a dictionary section generically: strings as labelled lines, arrays as lists. */
function render(value, label, depth = 0) {
  const pad = "  ".repeat(depth);
  if (value == null || typeof value === "boolean" || typeof value === "function") return;
  if (typeof value === "string" || typeof value === "number") {
    w(`${pad}- **${label}**: ${value}`);
  } else if (Array.isArray(value)) {
    if (value.every((v) => typeof v === "string")) {
      w(`${pad}- **${label}**:`);
      value.forEach((v) => w(`${pad}  - ${v}`));
    } else {
      w(`${pad}- **${label}**:`);
      value.forEach((v, i) => {
        if (v && typeof v === "object") {
          const head = v.title ?? v.label ?? v.q ?? v.value ?? v.key ?? `${i + 1}`;
          w(`${pad}  - ${head}`);
          Object.entries(v).forEach(([k, x]) => {
            if (x !== head) render(x, k, depth + 2);
          });
        } else w(`${pad}  - ${v}`);
      });
    }
  } else if (typeof value === "object") {
    w(`${pad}- **${label}**:`);
    Object.entries(value).forEach(([k, x]) => render(x, k, depth + 1));
  }
}

function copy(sections) {
  for (const l of L) {
    w(`**${l === "nl" ? "Nederlands" : "English"}**`);
    w();
    for (const s of sections) render(dict[l][s], s);
    w();
  }
}

function seo({ key, rest = [], title, description, h1, accent, schema, query }) {
  w("| | Nederlands | English |");
  w("|---|---|---|");
  w(`| URL | ${url(localePath("nl", key, ...rest))} | ${url(localePath("en", key, ...rest))} |`);
  if (query) w(`| Primary query | ${query.nl} | ${query.en} |`);
  w(`| Title tag | ${title.nl} | ${title.en} |`);
  w(`| Meta description | ${description.nl} | ${description.en} |`);
  if (h1) w(`| H1 | ${[].concat(h1.nl).join(" ")} | ${[].concat(h1.en).join(" ")} |`);
  if (accent) w(`| H1 keywords (orange) | ${[].concat(accent.nl).join(", ")} | ${[].concat(accent.en).join(", ")} |`);
  w(`| Schema | ${schema} | ${schema} |`);
  w();
}

function faqBlock(items) {
  for (const l of L) {
    w(`**${l === "nl" ? "Veelgestelde vragen" : "Frequently asked questions"}** (FAQPage)`);
    w();
    items[l].forEach((f) => {
      w(`- **${f.q}**`);
      w(`  ${f.a}`);
    });
    w();
  }
}

const brand = (t) => `${t} | Helios Benelux`;
const pick = (fn) => ({ nl: fn(nl, "nl"), en: fn(en, "en") });

// ---------------------------------------------------------------------------
w("# heliosbenelux.nl: complete site content, structured for SEO, AEO and GEO");
w();
w(`Generated from the site's content files on ${new Date().toISOString().slice(0, 10)} with \`pnpm content:doc\`. Do not edit by hand: change the content in \`apps/web-heliosbenelux/src/content/\` and regenerate.`);
w();
w("Rules behind every element below: [SEO, AEO and GEO guide](../seo-aeo-geo-guide.md).");
w();
w("## Contents");
w();
w("1. Source and approach");
w("2. Company facts (entity data)");
w("3. Pages: Home, Services (4), How we work, Build your team, Why faster, Our work, Insights, Partner, Contact, Thank you");
w(`4. Case studies (${publishedCases.length})`);
w("5. Old URL to new URL");
w("6. Machine-readable files: llms.txt, robots.txt, sitemap.xml");
w("7. Additions beyond the old site, and open items");
w();

w("## 1. Source and approach");
w();
w("The old heliosbenelux.nl (WordPress) consisted of a homepage, two contact pages and 29 case studies, plus 77 empty category and technology archives. Its content was collected in full and rewritten according to the SEO, AEO and GEO guide:");
w();
w("- **Every case study** is kept: 29 old stories became 25 pages. Three e-commerce stories are combined into one (\"e-commerce-magento\") and three fleet stories into one (\"telematics-fleet-management\"), so no page is thin or a near-duplicate. Every story is rewritten in its own words in native Dutch and British English, with an answer-first summary, requirements, solution, results, technology, Helios's role and three FAQs. No facts were added that were not in the original stories; client names stay anonymous.");
w("- **The homepage content** of the old site (hybrid model, build your own IT team with its roles, technical advisor with its two tracks, 9 countries, 10+ sectors, the Helios group partners, \"we zitten om de hoek\") is spread over the new homepage, service pages, How we work, Build your team and Contact.");
w("- **Added for AEO/GEO**: FAQ blocks with FAQPage markup on the homepage, every service page, How we work, Contact and every case; Organization/ProfessionalService, WebSite, Service, Article and BreadcrumbList schema; /llms.txt; explicit access for AI crawlers in robots.txt.");
w();

w("## 2. Company facts (entity data)");
w();
w("Used identically on the site, in the schema, in /llms.txt and (to do) on LinkedIn, Google Business Profile and directories.");
w();
w("| Fact | Value | Verified |");
w("|---|---|---|");
w(`| Brand name | ${company.brandName} | yes |`);
w(`| Legal name | ${company.legalName} | yes |`);
w(`| Address | ${company.address.street}, ${company.address.postalCode} ${company.address.city}, NL | ${company.address.verified ? "yes" : "pending"} |`);
w(`| Phone | ${company.phone.display} | ${company.phone.verified ? "yes" : "pending"} |`);
w(`| Email | ${company.email.display} | ${company.email.verified ? "yes" : "pending"} |`);
w(`| Parent | ${company.parent.name} (${company.parent.url}) | yes |`);
w(`| Team start | within ${facts.startWeeks.value} weeks | service promise |`);
w(`| Years in the Dutch market | ${facts.yearsDutchMarket.value} | ${facts.yearsDutchMarket.verified ? "yes" : "pending"} |`);
w(`| Engineers in the Helios group | ${facts.engineers.value} | ${facts.engineers.verified ? "yes" : "pending (old site: 150+ and 200+)"} |`);
w(`| Countries | ${facts.countries.value} | ${facts.countries.verified ? "yes" : "pending"} |`);
w(`| Sectors | 10+ (old site) | pending |`);
w();

w("## 3. Pages");
w();

// Home
w("### Home");
w();
seo({
  key: "home",
  title: pick((d) => d.meta.homeTitle),
  description: pick((d) => d.meta.homeDescription),
  h1: pick((d) => d.hero.title),
  accent: pick((d) => d.hero.titleAccent),
  query: { nl: "remote ontwikkelteam met Nederlandse projectleiding", en: "remote development team with Dutch project management" },
  schema: "Organization + ProfessionalService, WebSite, FAQPage",
});
w("**Answer first**: the lead under the H1 (hero.lead) answers \"what is Helios Benelux and what do I get\" in one paragraph.");
w();
copy(["hero", "letsTalk", "proof", "services", "bento", "partnerTeaser"]);
faqBlock(faqs.home);

// Services overview
w("### Services (overview)");
w();
seo({
  key: "services",
  title: pick((d) => brand(d.servicePages.title)),
  description: pick((d) => d.servicePages.description),
  h1: pick((d) => d.servicePages.title),
  accent: pick((d) => d.servicePages.titleAccent),
  query: { nl: "software ontwikkeling uitbesteden diensten", en: "software development outsourcing services" },
  schema: "BreadcrumbList",
});
copy(["servicePages"]);

for (const key of serviceKeys) {
  const item = pick((d) => d.services.items.find((s) => s.key === key));
  w(`### Service: ${item.en.title}`);
  w();
  seo({
    key: "services",
    rest: [key],
    title: { nl: brand(item.nl.title), en: brand(item.en.title) },
    description: pick((d) => d.servicePages.items[key].description),
    h1: { nl: item.nl.title, en: item.en.title },
    accent: { nl: "(automatic: whole title)", en: "(automatic: whole title)" },
    schema: "Service, FAQPage, BreadcrumbList",
  });
  for (const l of L) {
    w(`**${l === "nl" ? "Nederlands" : "English"}**`);
    w();
    render(item[l], "card");
    render(dict[l].servicePages.items[key], "page");
    w();
  }
  faqBlock(faqs[key]);
}

// Approach
w("### How we work (Werkwijze)");
w();
seo({
  key: "approach",
  title: pick((d) => brand(d.approachPage.title)),
  description: pick((d) => d.approachPage.description),
  h1: pick((d) => d.approachPage.title),
  accent: pick((d) => d.approachPage.titleAccent),
  query: { nl: "hybride ontwikkelteam Nederlandse tech lead", en: "hybrid development team Dutch tech lead" },
  schema: "FAQPage, BreadcrumbList",
});
copy(["approachPage", "hybrid"]);
faqBlock(faqs.approach);

// Builder
w("### Build your team");
w();
seo({
  key: "builder",
  title: pick((d) => brand(d.builderPage.title)),
  description: pick((d) => d.builder.lead),
  h1: pick((d) => d.builder.title),
  accent: pick((d) => d.builder.titleAccent),
  query: { nl: "IT-team samenstellen", en: "build a remote IT team" },
  schema: "BreadcrumbList",
});
copy(["builderPage", "builder"]);

// Faster
w("### Why it is faster with us");
w();
seo({
  key: "faster",
  title: pick((d) => brand(d.fasterPage.title)),
  description: pick((d) => d.fasterPage.lead),
  h1: pick((d) => d.fasterPage.title),
  accent: pick((d) => d.fasterPage.titleAccent),
  schema: "BreadcrumbList",
});
copy(["fasterPage"]);

// Work
w("### Our work (overview)");
w();
seo({
  key: "work",
  title: pick((d) => brand(d.work.pageTitle)),
  description: pick((d) => d.work.lead),
  h1: pick((d) => d.work.title),
  accent: pick((d) => d.work.titleAccent),
  query: { nl: "software case studies", en: "software development case studies" },
  schema: "BreadcrumbList",
});
copy(["work"]);

// Insights
w("### Insights");
w();
seo({
  key: "insights",
  title: pick((d) => brand(d.insights.pageTitle)),
  description: pick((d) => d.insights.lead),
  h1: pick((d) => d.insights.title),
  accent: pick((d) => d.insights.titleAccent),
  schema: "Article per insight, BreadcrumbList",
});
copy(["insights"]);
w("**Articles**");
w();
for (const a of sortedInsights) {
  w(`- ${a.date} · **${a.title.nl}** / ${a.title.en} (${url(localePath("nl", "insights", a.slug))})`);
  w(`  - nl: ${a.excerpt.nl}`);
  w(`  - en: ${a.excerpt.en}`);
}
w();

// Partner
w("### Partner (TechBuddy)");
w();
seo({
  key: "partner",
  rest: ["techbuddy"],
  title: pick((d) => brand(d.partnerPage.title)),
  description: pick((d) => d.partnerPage.lead),
  h1: pick((d) => d.partnerPage.title),
  accent: pick((d) => d.partnerPage.titleAccent),
  schema: "BreadcrumbList",
});
copy(["partnerPage"]);

// Contact
w("### Contact");
w();
seo({
  key: "contact",
  title: pick((d) => brand(d.contactPage.title)),
  description: pick((d) => d.contactPage.lead),
  h1: pick((d) => d.contactPage.title),
  accent: pick((d) => d.contactPage.titleAccent),
  query: { nl: "softwarebedrijf Nieuwegein", en: "software company Nieuwegein Utrecht" },
  schema: "Organization (address, contact point), FAQPage, BreadcrumbList",
});
copy(["contactPage", "callback"]);
faqBlock(faqs.contact);

w("### Thank you");
w();
copy(["thanks"]);

// Cases
w(`## 4. Case studies (${publishedCases.length})`);
w();
w("Every case page shows, in this order: H1 (title, keywords in orange), summary, client / service / industry, **In short** (answer-first, 40 to 60 words), challenge, what the client asked for, solution, results, our role, technology, FAQ. Schema: Article, FAQPage, BreadcrumbList.");
w();
w("| # | Case | Industry | Service | Technology | Old URL(s) |");
w("|---|---|---|---|---|---|");
publishedCases.forEach((c, i) => {
  const old = [c.slug, ...(c.legacySlugs ?? [])].filter((s) => s !== "e-commerce-magento" && s !== "telematics-fleet-management");
  w(`| ${i + 1} | ${c.title.en} | ${c.industry.en} | ${c.service.en} | ${c.tech.join(", ")} | ${old.map((s) => `/casestudy/${s}/`).join("<br>")} |`);
});
w();
for (const c of publishedCases) {
  w(`### ${c.title.nl}`);
  w();
  w(`*${c.title.en}*`);
  w();
  w("| | Nederlands | English |");
  w("|---|---|---|");
  w(`| URL | ${url(localePath("nl", "work", c.slug))} | ${url(localePath("en", "work", c.slug))} |`);
  w(`| Title tag | ${brand((caseSeoTitles[c.slug] || c.title).nl)} | ${brand((caseSeoTitles[c.slug] || c.title).en)} |`);
  w(`| Meta description | ${c.summary.nl} | ${c.summary.en} |`);
  w(`| Industry / service | ${c.industry.nl} / ${c.service.nl} | ${c.industry.en} / ${c.service.en} |`);
  w(`| Client | ${c.client.nl} | ${c.client.en} |`);
  if (c.metric) w(`| Key figure | ${c.metric.value} ${c.metric.label.nl} | ${c.metric.value} ${c.metric.label.en} |`);
  w(`| Technology | ${c.tech.join(", ")} | |`);
  if (c.legacySlugs) w(`| Merged from | ${c.legacySlugs.map((s) => `/casestudy/${s}/`).join(", ")} | |`);
  w();
  for (const l of L) {
    const nlL = l === "nl";
    w(`#### ${nlL ? "Nederlands" : "English"}`);
    w();
    w(`**${nlL ? "In het kort" : "In short"}** (${words(c.tldr[l])} words): ${c.tldr[l]}`);
    w();
    w(`**${nlL ? "Uitdaging" : "Challenge"}**: ${c.challenge[l]}`);
    w();
    w(`**${nlL ? "Wat de klant vroeg" : "What the client asked for"}**`);
    c.requirements[l].forEach((x) => w(`- ${x}`));
    w();
    w(`**${nlL ? "Oplossing" : "Solution"}**`);
    c.solution[l].forEach((x) => w(`- ${x}`));
    w();
    w(`**${nlL ? "Resultaat" : "Results"}**`);
    c.outcomes[l].forEach((x) => w(`- ${x}`));
    w();
    if (c.role) {
      w(`**${nlL ? "Onze rol" : "Our role"}**: ${c.role[l]}`);
      w();
    }
    w(`**FAQ**`);
    c.faq[l].forEach((f) => {
      w(`- **${f.q}**`);
      w(`  ${f.a}`);
    });
    w();
  }
}

// Redirects
w("## 5. Old URL to new URL");
w();
w("Every old URL gets exactly one 301 (no chains). `/contact-us-copy/` and the 77 empty `/casestudies/…` and `/cs-technologies/…` archives return 410 Gone.");
w();
w("| Old URL (heliosbenelux.nl) | New URL |");
w("|---|---|");
Object.entries(legacyRedirects)
  .filter(([from]) => !from.startsWith("/en") && from !== localePath("nl", "partner"))
  .forEach(([from, to]) => w(`| ${from}/ | ${to} |`));
w();

w("## 6. Machine-readable files");
w();
w(`- **/llms.txt** (${url("/llms.txt")}): plain-text map for AI assistants: who Helios Benelux is, key facts, services, key pages, all ${publishedCases.length} cases with industry and technology, and the homepage FAQ, in Dutch and English. Generated from the same content as the pages.`);
w(`- **/robots.txt**: all crawlers allowed on production, with GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended, Bingbot and CCBot named explicitly; staging is closed.`);
w(`- **/sitemap.xml**: every page in both languages with hreflang alternates.`);
w();

w("## 7. Additions beyond the old site, and open items");
w();
w("**Added**");
w();
w("- Answer-first \"In short\" paragraphs on all case studies, and FAQ blocks (with FAQPage markup) on the homepage, all four service pages, How we work, Contact and every case: " + (faqs.home.nl.length + serviceKeys.reduce((n, k) => n + faqs[k].nl.length, 0) + faqs.approach.nl.length + faqs.contact.nl.length + publishedCases.reduce((n, c) => n + c.faq.nl.length, 0)) + " questions per language.");
w("- Structured data: Organization + ProfessionalService (address, area served NL/BE/LU, contact point, knowsAbout, parent), WebSite, Service, Article, FAQPage, BreadcrumbList.");
w("- Insights articles (the old site had none) for informational queries such as nearshore vs offshore, the first 90 days with a remote team, AI and data, legacy modernisation.");
w("- Consistent entity names for industries, services and technologies across all cases.");
w();
w("**Open items (before launch)**");
w();
w("- Confirm the team size (old site: 150+ and 200+; new site: 210+), years in the Dutch market and the number of countries in the group facts sheet.");
w("- Confirm client facts that differ between old stories (telematics client: 14 or 17 years, 24 or 26 countries) before adding them as key figures.");
w("- Written client consent before naming any client; client-approved screenshots for case covers.");
w("- KvK and VAT numbers; Google Business Profile for Nieuwegein with the same name, address and phone.");
w("- Have a Dutch editor review the case texts once; then validate all schema with Google's Rich Results Test.");
w();

fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, lines.join("\n"), "utf8");
console.log(`Wrote ${path.relative(process.cwd(), out)} (${lines.length} lines, ${publishedCases.length} cases)`);
