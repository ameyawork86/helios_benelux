import type { CaseStudy, L } from "./case-types";
import { batchA } from "./cases/batch-a";
import { batchB } from "./cases/batch-b";
import { batchC } from "./cases/batch-c";
import { batchD } from "./cases/batch-d";
import { batchE } from "./cases/batch-e";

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
export const caseStudies: CaseStudy[] = [...batchA, ...batchB, ...batchC, ...batchD, ...batchE];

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
