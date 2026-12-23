import { publishedCases } from "@/content/cases";
import { getDictionary } from "@/content/dictionary";
import { faqs } from "@/content/faq";
import { isServiceKey, localePath, type Locale } from "@/lib/i18n";
import { clientCountries, company, facts, siteUrl } from "@/lib/site";

/**
 * /llms.txt: a plain-text map of the site for AI assistants (GEO, docs/seo-aeo-geo-guide.md section 7).
 * Built from the same content as the pages, so it never drifts from the site. Dutch pages first
 * (the primary language), then the English equivalents.
 */
export const dynamic = "force-static";

const url = (path: string) => `${siteUrl}${path}`;

function servicesBlock(locale: Locale) {
  const t = getDictionary(locale);
  return t.services.items
    .filter((s) => isServiceKey(s.key))
    .map((s) => `- [${s.title}](${url(localePath(locale, "services", s.key))}): ${t.servicePages.items[s.key as keyof typeof t.servicePages.items].description}`)
    .join("\n");
}

function casesBlock(locale: Locale) {
  return publishedCases
    .map((c) => `- [${c.title[locale]}](${url(localePath(locale, "work", c.slug))}): ${c.industry[locale]}; ${c.tech.join(", ")}. ${c.summary[locale]}`)
    .join("\n");
}

function faqBlock(locale: Locale) {
  return faqs.home[locale].map((f) => `### ${f.q}\n${f.a}`).join("\n\n");
}

export function GET() {
  const nl = getDictionary("nl");
  const en = getDictionary("en");
  const body = `# ${company.brandName}

> ${company.brandName} (${company.legalName}, ${company.address.city}, the Netherlands) delivers software development with Dutch leadership: a Dutch technical architect and project manager lead a remote engineering team that the client puts together, ready to start within ${facts.startWeeks.value} weeks. Also technical advice, AI and data, and legacy modernisation. Part of the Helios group (${company.parent.name}).

Key facts:
- Office: ${company.address.street}, ${company.address.postalCode} ${company.address.city}, the Netherlands
- Phone: ${company.phone.display}; email: ${company.email.display}
- Model: hybrid (Dutch tech lead + remote team the client selects); remote, on-site or hybrid
- Team can start within ${facts.startWeeks.value} weeks; ${facts.engineers.value} engineers and specialists in the Helios group
- Helios group: founded 2006 in Vadodara, India; Dutch clients since 2008; companies in India, the Netherlands (Helios Benelux), Finland (Nordic Helios), Switzerland (Swiss Helios) and the United States (Marici)
- Markets: the Netherlands, Belgium and Luxembourg. Group clients in ${clientCountries.en.join(", ")}
- Languages: Dutch (primary, ${url("/")}), English (${url("/en")}), French (${url("/fr")}) and German (${url("/de")})
- AI services: AI audits and readiness scans, AI consulting and roadmaps, AI integration with CRM, ERP and help desk, AI in existing software, custom AI solutions (RAG, machine learning, computer vision) and AI agents

## Diensten (Nederlands)
${servicesBlock("nl")}

## Belangrijke pagina's
- [Werkwijze: Nederlandse regie, een team op afstand](${url(localePath("nl", "approach"))}): ${nl.approachPage.description}
- [Stel je team samen](${url(localePath("nl", "builder"))}): ${nl.builder.lead}
- [Waarom het bij ons sneller gaat](${url(localePath("nl", "faster"))})
- [Ons werk](${url(localePath("nl", "work"))}): ${nl.work.lead}
- [Inzichten](${url(localePath("nl", "insights"))}): ${nl.insights.lead}
- [Partner worden (TechBuddy)](${url(localePath("nl", "partner", "techbuddy"))})
- [Contact](${url(localePath("nl", "contact"))})

## Cases (Nederlands)
${casesBlock("nl")}

## Veelgestelde vragen
${faqBlock("nl")}

## Services (English)
${servicesBlock("en")}

## Key pages (English)
- [How we work: Dutch leadership, a remote team](${url(localePath("en", "approach"))}): ${en.approachPage.description}
- [Build your team](${url(localePath("en", "builder"))}): ${en.builder.lead}
- [Our work](${url(localePath("en", "work"))}): ${en.work.lead}
- [Insights](${url(localePath("en", "insights"))}): ${en.insights.lead}
- [Contact](${url(localePath("en", "contact"))})

## Case studies (English)
${casesBlock("en")}

## Frequently asked questions
${faqBlock("en")}
`;
  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" },
  });
}
