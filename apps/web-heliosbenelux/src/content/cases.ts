import type { Locale } from "@/lib/i18n";
import type { CaseStudy, CaseStudyBase, CaseText, L } from "./case-types";
import { batchA } from "./cases/batch-a";
import { batchB } from "./cases/batch-b";
import { batchC } from "./cases/batch-c";
import { batchD } from "./cases/batch-d";
import { batchE } from "./cases/batch-e";
import { deA, frA } from "./cases/i18n-a";
import { deB, frB } from "./cases/i18n-b";
import { deC, frC } from "./cases/i18n-c";
import { deD, frD } from "./cases/i18n-d";
import { deE, frE } from "./cases/i18n-e";
import { caseSeoTitles } from "./cases/seo-titles";

export type { CaseStudy } from "./case-types";

/**
 * Helios Benelux case studies (PRD 6.1, 7.5, Appendix A.5).
 *
 * Source: all 29 stories of the old heliosbenelux.nl, rewritten for SEO, AEO and GEO
 * (docs/seo-aeo-geo-guide.md, section 3): answer-first summary, requirements, solution, results,
 * technology and FAQ, in Dutch and English. Three e-commerce stories are merged into
 * "e-commerce-magento" and three fleet stories into "telematics-fleet-management"; their old URLs
 * 301 to the merged story (see `legacySlugs` and src/lib/redirects.ts).
 * Client names are not published (no written consent yet, PRD D3).
 *
 * The stories live in src/content/cases/batch-*.ts, roughly ordered from most to least current.
 */
const caseTextFr: Record<string, CaseText> = { ...frA, ...frB, ...frC, ...frD, ...frE };
const caseTextDe: Record<string, CaseText> = { ...deA, ...deB, ...deC, ...deD, ...deE };

/**
 * Adds the French and German text (cases/i18n-*.ts) to a story written in Dutch and English. Every story
 * must have both translations, including the optional metric label and role when the source has them:
 * a missing one fails the build instead of showing English on a French or German page.
 */
function withTranslations(c: CaseStudyBase): CaseStudy {
  const fr = caseTextFr[c.slug];
  const de = caseTextDe[c.slug];
  if (!fr || !de) throw new Error(`Case "${c.slug}" needs a French and a German translation (src/content/cases/i18n-*.ts).`);
  const opt = (field: "metricLabel" | "role", has: boolean) => {
    if (has && (!fr[field] || !de[field])) throw new Error(`Case "${c.slug}" needs a French and German ${field}.`);
    return { fr: fr[field] ?? "", de: de[field] ?? "" };
  };
  const both = <K extends keyof CaseText>(k: K) => ({ fr: fr[k], de: de[k] }) as { fr: NonNullable<CaseText[K]>; de: NonNullable<CaseText[K]> };
  return {
    ...c,
    industry: { ...c.industry, ...both("industry") },
    service: { ...c.service, ...both("service") },
    metric: c.metric ? { value: c.metric.value, label: { ...c.metric.label, ...opt("metricLabel", true) } } : undefined,
    title: { ...c.title, ...both("title") },
    summary: { ...c.summary, ...both("summary") },
    tldr: { ...c.tldr, ...both("tldr") },
    client: { ...c.client, ...both("client") },
    challenge: { ...c.challenge, ...both("challenge") },
    requirements: { ...c.requirements, ...both("requirements") },
    solution: { ...c.solution, ...both("solution") },
    outcomes: { ...c.outcomes, ...both("outcomes") },
    role: c.role ? { ...c.role, ...opt("role", true) } : undefined,
    faq: { ...c.faq, ...both("faq") },
  };
}

export const caseStudies: CaseStudy[] = [...batchA, ...batchB, ...batchC, ...batchD, ...batchE].map(withTranslations);

/** Short search title for a case page in a locale (title tag), falling back to the full title. */
export function caseSeoTitle(slug: string, locale: Locale): string | undefined {
  if (locale === "fr") return caseTextFr[slug]?.seoTitle;
  if (locale === "de") return caseTextDe[slug]?.seoTitle;
  return caseSeoTitles[slug]?.[locale];
}

export const publishedCases = caseStudies.filter((c) => c.published);
export const getCase = (slug: string) => publishedCases.find((c) => c.slug === slug);

/** The published story that now holds an old heliosbenelux.nl case slug (its own, or a merge). */
export const caseForLegacySlug = (slug: string) =>
  publishedCases.find((c) => c.slug === slug) ?? publishedCases.find((c) => c.legacySlugs?.includes(slug));

/** Homepage "Ons werk" selection (PRD FR-H7). */
export const featuredSlugs = [
  "web-based-email-service",
  "data-visualisation-using-powerbi",
  "iot-ai-based-software-for-cnc-machines",
];

/**
 * Group stories shown as reference cards linking to heliossolutions.co. Empty now: every story,
 * including the telematics work, has its own page on heliosbenelux.nl.
 */
export const referenceCases: { slug: string; url: string; industry: L; title: L }[] = [];
