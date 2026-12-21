import Link from "@/components/SiteLink";
import type { CaseStudy } from "@/content/cases";
import { localePath, type Locale } from "@/lib/i18n";
import { CaseArt } from "./CaseCard";
import { ArrowRight } from "./Icons";
import { GlowCard } from "./ui/spotlight-card";

/**
 * Work showcase: one featured case (cover with its key figure, summary, technology) beside a short
 * index of further projects. Both columns share one height, so their tops and bottoms line up. Stacks
 * on small screens. No hover-to-reveal: every title and summary is readable at once.
 */
export function CaseShowcase({ cases, locale, readMore }: { cases: CaseStudy[]; locale: Locale; readMore: string }) {
  const [featured, ...rest] = cases;
  if (!featured) return null;
  const more = rest.slice(0, 3);

  return (
    <div className="work-feature" data-reveal="stagger">
      <GlowCard as="article" className="work-feature__main" glowColor="amber" style={{ "--i": 0 } as React.CSSProperties}>
        <div className="work-feature__cover">
          <CaseArt seed={featured.slug} className="work-feature__art" sizes="(min-width: 960px) 55vw, 100vw" />
          {featured.metric && (
            <p className="work-feature__metric">
              <strong>{featured.metric.value}</strong>
              <span>{featured.metric.label[locale]}</span>
            </p>
          )}
        </div>
        <div className="work-feature__body">
          <p className="work-feature__tag">{featured.industry[locale]}</p>
          <h3 className="work-feature__title">
            <Link href={localePath(locale, "work", featured.slug)} className="stretched-link">
              {featured.title[locale]}
            </Link>
          </h3>
          <p className="work-feature__summary">{featured.summary[locale]}</p>
          <ul className="work-feature__tech" aria-label="Tech">
            {featured.tech.slice(0, 4).map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <span className="work-feature__more" aria-hidden="true">
            {readMore}
            <ArrowRight size={16} />
          </span>
        </div>
      </GlowCard>

      <ol className="work-index">
        {more.map((c, i) => (
          <GlowCard as="li" key={c.slug} className="work-index__item" glowColor={(["blue", "pink", "yellow"] as const)[i % 3]} style={{ "--i": i + 1 } as React.CSSProperties}>
            <CaseArt seed={c.slug} metric={c.metric?.value} className="work-index__art" sizes="160px" />
            <div className="work-index__text">
              <p className="work-index__tag">{c.industry[locale]}</p>
              <h3 className="work-index__title">
                <Link href={localePath(locale, "work", c.slug)} className="stretched-link">
                  {c.title[locale]}
                </Link>
              </h3>
            </div>
            <span className="work-index__arrow" aria-hidden="true">
              <ArrowRight size={18} />
            </span>
          </GlowCard>
        ))}
      </ol>
    </div>
  );
}
