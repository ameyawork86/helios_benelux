import type { Locale } from "@/lib/i18n";

/** A value in every site language. */
export type L<T = string> = Record<Locale, T>;

/** A value in the two source languages the case files are written in (Dutch and English). */
export type L2<T = string> = Record<"nl" | "en", T>;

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

/** A case study as written in the batch files (Dutch and English). French and German come from cases/i18n-*.ts. */
export type CaseStudyBase = {
  slug: string;
  published: boolean;
  /** Old heliosbenelux.nl case slugs whose content is merged into this story (they 301 here). */
  legacySlugs?: string[];
  industry: L2;
  service: L2;
  tech: string[];
  metric?: { value: string; label: L2 };
  /** Outcome or product plus sector, plain words, max ~90 characters. */
  title: L2;
  /** One or two sentences for cards and the meta description (max ~160 characters). */
  summary: L2;
  /** "In short": 40 to 60 words, answer first, self-contained (AEO/GEO). */
  tldr: L2;
  client: L2;
  challenge: L2;
  requirements: L2<string[]>;
  solution: L2<string[]>;
  outcomes: L2<string[]>;
  /** One sentence on how Helios worked on it. */
  role?: L2;
  /** 3 buyer questions with self-contained answers of 40 to 80 words (FAQPage). */
  faq: L2<CaseFaq[]>;
  relatedProduct?: "solbi";
};

/** The translatable text of one case study, in one language. */
export type CaseText = {
  industry: string;
  service: string;
  metricLabel?: string;
  title: string;
  summary: string;
  tldr: string;
  client: string;
  challenge: string;
  requirements: string[];
  solution: string[];
  outcomes: string[];
  role?: string;
  faq: CaseFaq[];
  /** Short search title (title tag), at most 44 characters. */
  seoTitle: string;
};
