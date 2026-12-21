import type { Metadata } from "next";
import { FilterGrid } from "@/components/FilterGrid";
import { InsightCard } from "@/components/InsightCard";
import { MediaHero } from "@/components/MediaHero";
import { pagePhotos } from "@/content/media";
import { getDictionary } from "@/content/dictionary";
import { insightCategories, sortedInsights } from "@/content/insights";
import { localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

/** The index stays noindex while every article is unreviewed sample copy. */
const anyReviewed = sortedInsights.some((i) => i.reviewed);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  return pageMetadata({ locale, key: "insights", title: t.insights.pageTitle, description: t.insights.pageDescription, noindex: !anyReviewed });
}

export default async function InsightsPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  const n = t.insights;
  const [latest, ...rest] = sortedInsights;
  const usedCategories = insightCategories.filter((c) => rest.some((i) => i.category === c));

  return (
    <>
      <MediaHero photo={pagePhotos.insights} locale={locale} title={n.title} accent={n.titleAccent} lead={n.lead} crumbs={[{ href: localePath(locale, "home"), label: t.nav.home }, { label: n.pageTitle }]} crumbLabel={t.a11y.breadcrumb} />

      {latest && (
        <section className="section section--tight" aria-label={n.latest}>
          <div className="container" data-reveal>
            <InsightCard insight={latest} locale={locale} t={n} size="lg" />
          </div>
        </section>
      )}

      {rest.length > 0 && (
        <section className="section section--flush-top">
          <div className="container">
            <FilterGrid
              items={rest.map((a) => ({ id: a.slug, group: a.category, node: <InsightCard insight={a} locale={locale} t={n} /> }))}
              options={usedCategories.map((c) => ({ value: c, label: n.categories[c] }))}
              label={n.filterLabel}
              allLabel={n.filterAll}
              emptyText={n.empty}
            />
          </div>
        </section>
      )}
    </>
  );
}
