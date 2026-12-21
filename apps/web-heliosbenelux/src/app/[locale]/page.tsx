import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import { Bento } from "@/components/Bento";
import { CaseShowcase } from "@/components/CaseShowcase";
import { FaqSection } from "@/components/FaqSection";
import { ArrowRight } from "@/components/Icons";
import { InsightCard } from "@/components/InsightCard";
import { JsonLd } from "@/components/JsonLd";
import { ServiceSlider, type ServiceCard } from "@/components/ServiceSlider";
import { SunHero } from "@/components/SunHero";
import { Circuit } from "@/components/ui/Circuit";
import { GlowCard } from "@/components/ui/spotlight-card";
import { featuredSlugs, getCase, publishedCases } from "@/content/cases";
import { fill, getDictionary } from "@/content/dictionary";
import { faqs } from "@/content/faq";
import { sortedInsights } from "@/content/insights";
import { stagePhotos } from "@/content/media";
import { isLocale, isServiceKey, localePath, type Locale } from "@/lib/i18n";
import { starterHref } from "@/lib/links";
import { pageMetadata, websiteJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return pageMetadata({ locale, key: "home", title: t.meta.homeTitle, description: t.meta.homeDescription, absoluteTitle: true });
}

/**
 * Homepage: a short overview. Every block hands off to its own page (services, approach, work,
 * insights, partner), so the menu topics each have a page of their own.
 */
export default async function HomePage({ params }: Props) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const t = getDictionary(locale);

  const showcase = [...featuredSlugs, "iot-based-health-telemonitoring-application"]
    .map((s) => getCase(s))
    .filter((c) => c !== undefined);
  const latest = sortedInsights.slice(0, 3);

  const services: ServiceCard[] = t.services.items.filter((s) => isServiceKey(s.key)).map((s) => ({
    key: s.key,
    id: `dienst-${s.key}`,
    title: s.title,
    lead: s.lead,
    points: s.points,
    cta: fill(t.servicePages.more, { service: s.title }),
    href: localePath(locale, "services", s.key),
    mock: s.mock,
  }));

  return (
    <>
      {/* Hero + Let's Talk (FR-H1): the sunrise banner, the card on the horizon */}
      <SunHero
        title={t.hero.title}
        accent={t.hero.titleAccent}
        lead={t.hero.lead}
        size="lg"
        after={
          <>
            <GlowCard className="lets-talk lets-talk--wide" role="group" aria-labelledby="lets-talk-title">
              <h2 id="lets-talk-title" className="lets-talk__title">
                <span className="lets-talk__pulse" aria-hidden="true" />
                {t.letsTalk.title}
              </h2>
              <ul className="lets-talk__starters">
                {t.letsTalk.starters.map((s, i) => (
                  <li key={s.label} style={{ "--i": i } as React.CSSProperties}>
                    <Link href={starterHref(locale, s.target)}>
                      <span>{s.label}</span>
                      <ArrowRight size={18} />
                    </Link>
                  </li>
                ))}
              </ul>
            </GlowCard>

            {/* Proof strip (FR-H2). Values pending the group facts sheet (D10). */}
            <ul className="proof" data-reveal="stagger">
              {t.proof.map((p, i) => (
                <li key={p.label} style={{ "--i": i } as React.CSSProperties}>
                  <strong data-count>{p.value}</strong>
                  <span>{p.label}</span>
                </li>
              ))}
            </ul>
          </>
        }
      >
        <div className="btn-row">
          <Link href={localePath(locale, "builder")} className="btn btn--primary btn--lg">
            {t.hero.primary}
            <ArrowRight size={18} />
          </Link>
          <Link href={localePath(locale, "work")} className="btn btn--secondary btn--lg">
            {t.hero.secondary}
          </Link>
        </div>
      </SunHero>

      {/* Services slider (FR-H5, FR-H6): each card leads to its service page */}
      <section className="section section--mist" aria-labelledby="services-title">
        <div className="container">
          <div className="section-head section-head--row">
            <div>
              <h2 id="services-title" className="section-title">
                {t.services.title}
              </h2>
              <p className="lead">{t.services.lead}</p>
            </div>
            <Link href={localePath(locale, "services")} className="btn btn--secondary">
              {t.nav.servicesAll}
              <ArrowRight size={18} />
            </Link>
          </div>
          <ServiceSlider items={services} labels={t.a11y} />
        </div>
      </section>

      {/* Why teams start faster (replaces the step-by-step process) */}
      <Bento
        b={t.bento}
        title={t.bento.title}
        lead={t.bento.lead}
        cta={{ href: localePath(locale, "faster"), label: t.bento.more }}
        headingId="bento-title"
        photos={stagePhotos}
      />

      {/* Ons werk (FR-H7) */}
      <section className="section section--mist" aria-labelledby="work-title">
        <div className="container">
          <div className="section-head section-head--row">
            <div>
              <h2 id="work-title" className="section-title">
                {t.work.homeTitle}
              </h2>
              <p className="lead">{t.work.homeLead}</p>
            </div>
            <Link href={localePath(locale, "work")} className="btn btn--secondary">
              {t.work.all}
              <ArrowRight size={18} />
            </Link>
          </div>
          <CaseShowcase cases={showcase.length ? showcase : publishedCases.slice(0, 4)} locale={locale} readMore={t.work.readMore} />
        </div>
      </section>

      {/* Insights */}
      {latest.length > 0 && <section className="section" aria-labelledby="insights-title">
        <div className="container">
          <div className="section-head section-head--row">
            <div>
              <h2 id="insights-title" className="section-title">
                {t.insights.homeTitle}
              </h2>
              <p className="lead">{t.insights.homeLead}</p>
            </div>
            <Link href={localePath(locale, "insights")} className="btn btn--secondary">
              {t.insights.all}
              <ArrowRight size={18} />
            </Link>
          </div>
          <ul className="grid grid--3" data-reveal="stagger">
            {latest.map((a, i) => (
              <li key={a.slug} style={{ "--i": i } as React.CSSProperties}>
                <InsightCard insight={a} locale={locale} t={t.insights} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      }
      {/* Frequently asked questions (AEO/GEO): visible answers plus FAQPage markup */}
      <FaqSection id="faq-title" title={t.faqUi.title} lead={t.faqUi.lead} items={faqs.home[locale]} className="section section--flush-top" />
      <JsonLd data={websiteJsonLd(locale)} />

      {/* Partner teaser (FR-H8) */}
      <section className="section section--flush-top" aria-labelledby="partner-title">
        <div className="container">
          <GlowCard className="partner-band">
            <span className="partner-band__lines" aria-hidden="true">
              <Circuit variant="page" />
            </span>
            <div>
              <h2 id="partner-title" className="partner-band__title">
                {t.partnerTeaser.title}
              </h2>
              <p>{t.partnerTeaser.body}</p>
            </div>
            <Link href={localePath(locale, "partner", "techbuddy")} className="btn btn--primary">
              {t.partnerTeaser.cta}
              <ArrowRight size={18} />
            </Link>
          </GlowCard>
        </div>
      </section>
    </>
  );
}
