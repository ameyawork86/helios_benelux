import { locales, type Locale } from "@/lib/i18n";

type LegalSection = { heading: string; paragraphs: string[] };
type LegalPolicy = { approved: boolean; version: string; sections: Record<Locale, LegalSection[]> };
/** Populate with the approved company text. Empty drafts never authorize production lead collection. */
export const legalPolicies: Record<"privacy" | "cookies" | "terms", LegalPolicy> = {
  privacy: { approved: false, version: "", sections: { nl: [], en: [], fr: [], de: [] } },
  cookies: { approved: false, version: "", sections: { nl: [], en: [], fr: [], de: [] } },
  terms: { approved: false, version: "", sections: { nl: [], en: [], fr: [], de: [] } },
};

export function policyReady(policy: LegalPolicy): boolean {
  return policy.approved && !!policy.version.trim() && locales.every((locale: Locale) =>
    policy.sections[locale].length > 0 && policy.sections[locale].every((section) =>
      !!section.heading.trim() && section.paragraphs.length > 0 && section.paragraphs.every((text) => !!text.trim())));
}
