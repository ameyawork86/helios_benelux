import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import { CaseArt, CaseCard, ReferenceCard } from "@/components/CaseCard";
import { FilterGrid } from "@/components/FilterGrid";
import { ArrowRight } from "@/components/Icons";
import { MediaHero } from "@/components/MediaHero";
import { pagePhotos } from "@/content/media";
import { GlowCard } from "@/components/ui/spotlight-card";
import { featuredSlugs, getCase, publishedCases, referenceCases } from "@/content/cases";
import { getDictionary } from "@/content/dictionary";
import { localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  return pageMetadata({ locale, key: "work", title: t.work.pageTitle, description: t.work.pageDescription });
}

/** "Ons werk": a featured case, then every case filterable by industry (PRD FR-CS4). */
export default async function WorkPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  const w = t.work;
  const featured = getCase(featuredSlugs[0]);

  const industries = Array.from(
    new Map([...publishedCases, ...referenceCases].map((c) => [c.industry.en, c.industry[locale]] as const)).entries(),
  ).map(([value, label]) => ({ value, label }));

  const items = [
    ...publishedCases.map((c) => ({ id: c.slug, group: c.industry.en, node: <CaseCard c={c} locale={locale} t={w} /> })),
    ...referenceCases.map((r) => ({
      id: r.slug,
      group: r.industry.en,
      node: <ReferenceCard title={r.title[locale]} industry={r.industry[locale]} url={r.url} label={w.reference} />,
    })),
  ];

  return (
    <>
      <MediaHero photo={pagePhotos.work} locale={locale} title={w.title} accent={w.titleAccent} lead={w.lead} crumbs={[{ href: localePath(locale, "home"), label: t.nav.home }, { label: w.pageTitle }]} crumbLabel={t.a11y.breadcrumb} />

      {featured && (
        <section className="section section--tight" aria-label={w.featured}>
          <div className="container">
            <GlowCard as="article" className="feature-case" data-reveal="">
              <CaseArt seed={featured.slug} metric={featured.metric?.value} className="feature-case__art" sizes="(min-width: 900px) 60vw, 100vw" />
              <div className="feature-case__body">
                <p className="feature-case__tag">
                  {w.featured}: {featured.industry[locale]}
                </p>
                <h2 className="feature-case__title">
                  <Link href={localePath(locale, "work", featured.slug)} className="stretched-link">
                    {featured.title[locale]}
                  </Link>
                </h2>
                <p className="feature-case__summary">{featured.summary[locale]}</p>
                {featured.metric && (
                  <p className="feature-case__metric">
                    <strong>{featured.metric.value}</strong> {featured.metric.label[locale]}
                  </p>
                )}
                <span className="case-card__more" aria-hidden="true">
                  {w.readMore}
                  <ArrowRight size={16} />
                </span>
              </div>
            </GlowCard>
          </div>
        </section>
      )}

      <section className="section section--flush-top">
        <div className="container">
          <FilterGrid items={items} options={industries} label={w.filterLabel} allLabel={w.filterAll} countTemplate={w.count} emptyText={({ nl: "Geen projecten in deze sector.", en: "No projects in this industry.", fr: "Aucun projet dans ce secteur.", de: "Keine Projekte in dieser Branche." } as const)[locale]} />
        </div>
      </section>
    </>
  );
}
