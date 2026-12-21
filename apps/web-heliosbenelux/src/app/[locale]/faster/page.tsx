import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import { Bento } from "@/components/Bento";
import { ArrowRight, Check } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { MediaHero } from "@/components/MediaHero";
import { getDictionary } from "@/content/dictionary";
import { pagePhotos, stagePhotos } from "@/content/media";
import { localePath, type Locale } from "@/lib/i18n";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  return pageMetadata({ locale, key: "faster", title: t.fasterPage.title, description: t.fasterPage.description });
}

/**
 * "Why it is faster": its own page under How we work. The six reasons as the animated bento grid,
 * then a comparison with the usual routes (hiring yourself, classic outsourcing).
 */
export default async function FasterPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  const f = t.fasterPage;
  const helios = f.cols.length - 1;

  return (
    <>
      <MediaHero
        title={f.title} accent={f.titleAccent}
        lead={f.lead}
        photo={pagePhotos.faster}
        locale={locale}
        crumbLabel={t.a11y.breadcrumb}
        crumbs={[
          { href: localePath(locale, "home"), label: t.nav.home },
          { href: localePath(locale, "approach"), label: t.nav.approach },
          { label: t.bento.more },
        ]}
      >
        <div className="btn-row">
          <Link href={localePath(locale, "builder")} className="btn btn--primary btn--lg">
            {t.hero.primary}
            <ArrowRight size={18} />
          </Link>
          <Link href={localePath(locale, "contact")} className="btn btn--secondary btn--lg">
            {t.bento.cta}
          </Link>
        </div>
      </MediaHero>

      <Bento
        b={t.bento}
        title={f.gridTitle}
        lead={f.gridLead}
        cta={{ href: localePath(locale, "builder"), label: t.hero.primary }}
        headingId="grid-title"
        photos={stagePhotos}
      />

      <section className="section" aria-labelledby="compare-title">
        <div className="container">
          <div className="section-head section-head--row">
            <div>
              <h2 id="compare-title" className="section-title">
                {f.compareTitle}
              </h2>
              <p className="lead">{f.compareLead}</p>
            </div>
            <Link href={localePath(locale, "approach")} className="btn btn--secondary">
              {f.model}
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="compare" data-reveal="">
            <table className="compare__table">
              <thead>
                <tr>
                  <td />
                  {f.cols.map((col, i) => (
                    <th key={col} scope="col" className={i === helios ? "compare__us" : undefined}>
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {f.rows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {row.values.map((v, i) => (
                      <td key={f.cols[i]} data-label={f.cols[i]} className={i === helios ? "compare__us" : undefined}>
                        <span>
                          {i === helios && <Check size={16} />}
                          {v}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <JsonLd
        data={breadcrumbJsonLd([
          { name: t.nav.home, path: localePath(locale, "home") },
          { name: t.nav.approach, path: localePath(locale, "approach") },
          { name: t.bento.more, path: localePath(locale, "faster") },
        ])}
      />
    </>
  );
}
