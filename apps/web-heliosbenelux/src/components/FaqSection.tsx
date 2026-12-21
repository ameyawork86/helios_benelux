import type { CaseFaq } from "@/content/case-types";
import { faqJsonLd } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

/**
 * Frequently asked questions as native disclosure widgets (work without JavaScript, keyboard and
 * screen-reader friendly), with the matching FAQPage markup. The first answer is open, so the most
 * important answer is visible straight away. Answers are fully in the HTML, so crawlers and AI
 * assistants read them even when they are collapsed.
 */
export function FaqSection({
  id,
  title,
  lead,
  items,
  className = "section",
}: {
  id: string;
  title: string;
  lead?: string;
  items: CaseFaq[];
  className?: string;
}) {
  if (!items.length) return null;
  return (
    <section className={className} aria-labelledby={id}>
      <div className="container faq">
        <div className="faq__head">
          <h2 id={id} className="section-title">
            {title}
          </h2>
          {lead && <p className="lead">{lead}</p>}
        </div>
        <div className="faq__list">
          {items.map((f, i) => (
            <details key={f.q} className="faq__item" open={i === 0}>
              <summary className="faq__q">
                <span>{f.q}</span>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <p className="faq__a">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd data={faqJsonLd(items)} />
    </section>
  );
}
