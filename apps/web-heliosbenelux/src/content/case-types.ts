import type { Locale } from "@/lib/i18n";

/** A value in both site languages. */
export type L<T = string> = Record<Locale, T>;

export type CaseFaq = { q: string; a: string };

/**
 * One case study. Structure and writing rules: docs/seo-aeo-geo-guide.md, section 3.
 * Every claim must come from the original heliosbenelux.nl story; no invented numbers or client names.
 */
export type CaseStudy = {
  slug: string;
  published: boolean;
  /** Old heliosbenelux.nl case slugs whose content is merged into this story (they 301 here). */
  legacySlugs?: string[];
  industry: L;
  service: L;
  tech: string[];
  metric?: { value: string; label: L };
  /** Outcome or product plus sector, plain words, max ~90 characters. */
  title: L;
  /** One or two sentences for cards and the meta description (max ~160 characters). */
  summary: L;
  /** "In short": 40 to 60 words, answer first, self-contained (AEO/GEO). */
  tldr: L;
  client: L;
  challenge: L;
  requirements: L<string[]>;
  solution: L<string[]>;
  outcomes: L<string[]>;
  /** One sentence on how Helios worked on it. */
  role?: L;
  /** 3 buyer questions with self-contained answers of 40 to 80 words (FAQPage). */
  faq: L<CaseFaq[]>;
  relatedProduct?: "solbi";
};
