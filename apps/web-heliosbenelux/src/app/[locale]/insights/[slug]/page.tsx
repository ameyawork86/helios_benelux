import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/SiteLink";
import { notFound } from "next/navigation";
import { ArrowRight } from "@/components/Icons";
import { InsightCard, InsightMeta } from "@/components/InsightCard";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ReadingProgress } from "@/components/ReadingProgress";
import { getDictionary } from "@/content/dictionary";
import { getInsight, publishedInsights, sortedInsights, type Block } from "@/content/insights";
import { insightPhoto } from "@/content/media";
import { localePath, locales, type Locale } from "@/lib/i18n";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { company, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((locale) => publishedInsights.map((i) => ({ locale, slug: i.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = raw as Locale;
  const a = getInsight(slug);
  if (!a) return {};
  return pageMetadata({ locale, key: "insights", rest: [slug], title: a.title[locale], description: a.excerpt[locale], noindex: !a.reviewed });
}

/** Anchor id for a section heading, shared by the heading and the contents list in the aside. */
const headingId = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function renderBlock(block: Block, i: number) {
  switch (block.type) {
    case "h2":
      return (
        <h2 key={i} id={headingId(block.text)}>
          {block.text}
        </h2>
      );
    case "ul":
      return (
        <ul key={i}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote key={i}>
          <p>{block.text}</p>
        </blockquote>
      );
    default:
      return <p key={i}>{block.text}</p>;
  }
}

export default async function InsightPage({ params }: Props) {
  const { locale: raw, slug } = await params;
  const locale = raw as Locale;
  const a = getInsight(slug);
  if (!a) notFound();
  const t = getDictionary(locale);
  const n = t.insights;
  const related = sortedInsights
    .filter((o) => o.slug !== a.slug)
    .sort((x, y) => Number(y.category === a.category) - Number(x.category === a.category))
    .slice(0, 3);
  const headings = a.body[locale].flatMap((b) => (b.type === "h2" ? [b.text] : []));
  const url = `${siteUrl}${localePath(locale, "insights", a.slug)}`;

  return (
    <>
      <ReadingProgress label={t.a11y.progress} />
      <PageHero
        title={a.title[locale]}
        size="md"
        crumbLabel={t.a11y.breadcrumb}
        crumbs={[
          { href: localePath(locale, "home"), label: t.nav.home },
          { href: localePath(locale, "insights"), label: n.pageTitle },
          { label: n.categories[a.category] },
        ]}
      >
        <div className="article-head">
          <span className="article-head__tag">{n.categories[a.category]}</span>
          <InsightMeta insight={a} locale={locale} t={n} />
          <span className="article-head__by">{n.by}</span>
        </div>
      </PageHero>

      <div className="container cover">
        <div className="cover__frame">
          <Image src={insightPhoto(a.slug, a.category)} alt="" fill priority sizes="(min-width: 1260px) 1200px, 100vw" className="cover__img" />
        </div>
      </div>

      <section className="section">
        <div className="container article-layout">
          <article className="prose article" id="article">
            <p className="article__lede">{a.excerpt[locale]}</p>
            {a.body[locale].map(renderBlock)}
          </article>
          <aside className="article-aside">
            {headings.length > 1 && (
              <nav className="article-toc" aria-label={n.toc}>
                <p className="article-toc__title">{n.toc}</p>
                <ol>
                  {headings.map((h) => (
                    <li key={h}>
                      <a href={`#${headingId(h)}`}>{h}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <div className="article-aside__card">
              <h2 className="article-aside__title">{n.ctaTitle}</h2>
              <p>{n.ctaBody}</p>
              <Link href={localePath(locale, "contact")} className="btn btn--primary btn--block">
                {t.nav.cta}
                <ArrowRight size={18} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section--mist">
          <div className="container">
            <div className="section-head section-head--row">
              <div>
                <h2 className="section-title">{n.related}</h2>
                <p className="lead">{n.relatedLead}</p>
              </div>
              <Link href={localePath(locale, "insights")} className="btn btn--secondary">
                {n.all}
                <ArrowRight size={18} />
              </Link>
            </div>
            <ul className="grid grid--3" data-reveal="stagger">
              {related.map((r, i) => (
                <li key={r.slug} style={{ "--i": i } as React.CSSProperties}>
                  <InsightCard insight={r} locale={locale} t={n} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title[locale],
          description: a.excerpt[locale],
          datePublished: a.date,
          inLanguage: locale === "nl" ? "nl-NL" : "en",
          mainEntityOfPage: url,
          author: { "@type": "Organization", name: company.brandName },
          publisher: { "@type": "Organization", name: company.brandName, logo: { "@type": "ImageObject", url: `${siteUrl}/icon.png` } },
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: t.nav.home, path: localePath(locale, "home") },
          { name: n.pageTitle, path: localePath(locale, "insights") },
          { name: a.title[locale], path: localePath(locale, "insights", a.slug) },
        ])}
      />
    </>
  );
}
