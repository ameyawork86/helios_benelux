import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import { notFound } from "next/navigation";
import { CaseArt, CaseCard } from "@/components/CaseCard";
import { FaqSection } from "@/components/FaqSection";
import { ArrowRight, ArrowUpRight, Check } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ReadingProgress } from "@/components/ReadingProgress";
import { getCase, publishedCases } from "@/content/cases";
import { caseSeoTitles } from "@/content/cases/seo-titles";
import { getDictionary } from "@/content/dictionary";
import { localePath, locales, type Locale } from "@/lib/i18n";
import { breadcrumbJsonLd, caseJsonLd, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((locale) => publishedCases.map((c) => ({ locale, slug: c.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = raw as Locale;
  const c = getCase(slug);
  if (!c) return {};
  return pageMetadata({ locale, key: "work", rest: [slug], title: caseSeoTitles[slug]?.[locale] ?? c.title[locale], description: c.summary[locale] });
}

/** Case-study template (PRD FR-CS1, FR-CS2): one language per page, outcomes up front. */
export default async function CasePage({ params }: Props) {
  const { locale: raw, slug } = await params;
  const locale = raw as Locale;
  const c = getCase(slug);
  if (!c) notFound();
  const t = getDictionary(locale);
  const w = t.work;
  const index = publishedCases.findIndex((o) => o.slug === c.slug);
  const next = publishedCases[(index + 1) % publishedCases.length];
  const related = publishedCases
    .filter((o) => o.slug !== c.slug && o.slug !== next.slug)
    .sort((a, b) => Number(b.industry.en === c.industry.en) - Number(a.industry.en === c.industry.en))
    .slice(0, 3);

  return (
    <>
      <ReadingProgress label={t.a11y.progress} />
      <PageHero
        title={c.title[locale]}
        lead={c.summary[locale]}
        size="lg"
        crumbLabel={t.a11y.breadcrumb}
        crumbs={[
          { href: localePath(locale, "home"), label: t.nav.home },
          { href: localePath(locale, "work"), label: w.pageTitle },
          { label: c.industry[locale] },
        ]}
      >
        <dl className="case-meta">
          <div>
            <dt>{w.client}</dt>
            <dd>{c.client[locale]}</dd>
          </div>
          <div>
            <dt>{w.service}</dt>
            <dd>{c.service[locale]}</dd>
          </div>
          <div>
            <dt>{w.industry}</dt>
            <dd>{c.industry[locale]}</dd>
          </div>
        </dl>
      </PageHero>

      <div className="container case-cover">
        <CaseArt seed={c.slug} metric={c.metric?.value} className="case-cover__art" sizes="(min-width: 1280px) 1200px, 100vw" priority />
      </div>

      <section className="section section--flush-top">
        <div className="container case">
          <article className="case__body" id="article">
            {/* Answer first (AEO/GEO): the whole story in one self-contained paragraph */}
            <div className="case__tldr">
              <span className="case__tldr-label">{w.tldr}</span>
              <p>{c.tldr[locale]}</p>
            </div>

            <h2>{w.challenge}</h2>
            <p className="case__lede">{c.challenge[locale]}</p>

            {c.requirements[locale].length > 0 && (
              <>
                <h2>{w.requirements}</h2>
                <ul className="check-list">
                  {c.requirements[locale].map((r) => (
                    <li key={r}>
                      <Check size={18} />
                      {r}
                    </li>
                  ))}
                </ul>
              </>
            )}

            <h2>{w.solution}</h2>
            <ul className="check-list">
              {c.solution[locale].map((s) => (
                <li key={s}>
                  <Check size={18} />
                  {s}
                </li>
              ))}
            </ul>

            <h2>{w.outcomes}</h2>
            <ul className="outcomes" data-reveal="stagger">
              {c.outcomes[locale].map((o, i) => (
                <li key={o} style={{ "--i": i } as React.CSSProperties}>
                  {o}
                </li>
              ))}
            </ul>

            {c.role && (
              <>
                <h2>{w.role}</h2>
                <p className="case__role">{c.role[locale]}</p>
              </>
            )}

            {c.relatedProduct === "solbi" && (
              <aside className="callout">
                <h3>{w.solbiTitle}</h3>
                <p>
                  {w.solbiBody}{" "}
                  <a href="https://www.solbi.ai" rel="noopener">
                    {w.solbiLink}
                    <ArrowUpRight size={14} />
                  </a>
                </p>
              </aside>
            )}
          </article>

          <aside className="case__facts">
            {c.metric && (
              <p className="case__metric">
                <strong data-count>{c.metric.value}</strong>
                <span>{c.metric.label[locale]}</span>
              </p>
            )}
            <div>
              <h2 className="case__facts-title">{w.tech}</h2>
              <ul className="tags">
                {c.tech.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div className="case__cta">
              <h2 className="case__facts-title">{w.ctaTitle}</h2>
              <p>{w.ctaBody}</p>
              <Link href={localePath(locale, "contact")} className="btn btn--primary btn--block">
                {t.nav.cta}
                <ArrowRight size={18} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <FaqSection id="case-faq" title={w.faqTitle} lead={w.faqLead} items={c.faq[locale]} className="section section--flush-top" />

      <section className="section section--tight">
        <div className="container">
          <Link href={localePath(locale, "work", next.slug)} className="next-case">
            <span className="next-case__label">{w.next}</span>
            <span className="next-case__title">{next.title[locale]}</span>
            <span className="next-case__arrow" aria-hidden="true">
              <ArrowRight size={28} />
            </span>
          </Link>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section--mist">
          <div className="container">
            <div className="section-head section-head--row">
              <div>
                <h2 className="section-title">{w.related}</h2>
                <p className="lead">{w.relatedLead}</p>
              </div>
              <Link href={localePath(locale, "work")} className="btn btn--secondary">
                {w.all}
                <ArrowRight size={18} />
              </Link>
            </div>
            <ul className="grid grid--3" data-reveal="stagger">
              {related.map((r, i) => (
                <li key={r.slug} style={{ "--i": i } as React.CSSProperties}>
                  <CaseCard c={r} locale={locale} t={w} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <JsonLd
        data={caseJsonLd({
          title: c.title[locale],
          description: c.tldr[locale],
          path: localePath(locale, "work", c.slug),
          locale,
          industry: c.industry[locale],
          tech: c.tech,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: t.nav.home, path: localePath(locale, "home") },
          { name: w.pageTitle, path: localePath(locale, "work") },
          { name: c.title[locale], path: localePath(locale, "work", c.slug) },
        ])}
      />
    </>
  );
}
