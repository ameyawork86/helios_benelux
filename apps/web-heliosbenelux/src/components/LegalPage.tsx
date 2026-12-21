import type { Dictionary } from "@/content/dictionary";
import { PageHero } from "./PageHero";
import { legalPolicies, policyReady } from "@/content/legal";
import type { Locale } from "@/lib/i18n";

/**
 * Legal page skeleton. Real text comes from the group legal baseline + Helios Benelux addendum (PRD FR-L1).
 * Pages using this are noindex until legal approves the text.
 */
export function LegalPage({ title, sections, notice, policy, locale }: { title: string; sections: string[]; notice: Dictionary["legal"]["draftNotice"]; policy: keyof typeof legalPolicies; locale: Locale }) {
  const approved = policyReady(legalPolicies[policy]);
  const content = legalPolicies[policy].sections[locale];
  return (
    <>
      <PageHero title={title} size="sm" />
      <section className="section">
        <div className="container prose">
          {!approved && <p className="notice">{notice}</p>}
          {approved ? content.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((text) => <p key={text}>{text}</p>)}</section>) : sections.map((s, i) => (
            <section key={s}>
              <h2>
                {i + 1}. {s}
              </h2>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
