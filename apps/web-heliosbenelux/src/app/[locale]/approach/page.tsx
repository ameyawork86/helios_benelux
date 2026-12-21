import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import Image from "next/image";
import { menuHref } from "@/components/Header";
import { ArrowRight, ServiceIcon } from "@/components/Icons";
import { MediaHero } from "@/components/MediaHero";
import { GlowCard } from "@/components/ui/spotlight-card";
import { getDictionary } from "@/content/dictionary";
import { faqs } from "@/content/faq";
import { FaqSection } from "@/components/FaqSection";
import { pagePhotos } from "@/content/media";
import { localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

const topicPhotos: Record<string, (typeof pagePhotos)[keyof typeof pagePhotos]> = {
  process: pagePhotos.faster,
  builder: pagePhotos.builder,
  partner: pagePhotos.partner,
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  return pageMetadata({ locale, key: "approach", title: t.nav.approach, description: t.approachPage.description });
}

export default async function ApproachPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  const a = t.approachPage;
  const contact = localePath(locale, "contact");

  return (
    <>
      <MediaHero
        title={a.title} accent={a.titleAccent}
        lead={a.lead}
        photo={pagePhotos.approach}
        locale={locale}
        crumbLabel={t.a11y.breadcrumb}
        crumbs={[{ href: localePath(locale, "home"), label: t.nav.home }, { label: t.nav.approach }]}
      >
        <div className="btn-row">
          <Link href={localePath(locale, "builder")} className="btn btn--primary btn--lg">
            {t.hero.primary}
            <ArrowRight size={18} />
          </Link>
          <Link href={contact} className="btn btn--secondary btn--lg">
            {t.hybrid.cta}
          </Link>
        </div>
      </MediaHero>

      {/* The hybrid model: who sits where */}
      <section className="section" aria-labelledby="model-title">
        <div className="container split">
          <div>
            <h2 id="model-title" className="section-title">
              {a.modelTitle}
            </h2>
            <p className="lead">{t.hybrid.lead}</p>
            <ul className="feature-list" data-reveal="stagger">
              {t.hybrid.points.map((p, i) => (
                <li key={p.title} style={{ "--i": i } as React.CSSProperties}>
                  <span className="feature-list__icon">
                    <ServiceIcon name={["hybrid", "team", "process"][i] ?? "hybrid"} />
                  </span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <GlowCard as="figure" className="bridge" data-reveal="" aria-hidden="true">
            <div className="bridge__node bridge__node--you">{t.hybrid.diagramLead}</div>
            <svg className="bridge__wire" viewBox="0 0 4 80" preserveAspectRatio="none">
              <line x1="2" y1="0" x2="2" y2="80" />
            </svg>
            <div className="bridge__node bridge__node--lead">
              <span className="bridge__flag">NL</span>
              {t.hybrid.diagramMiddle}
            </div>
            <svg className="bridge__wire" viewBox="0 0 4 80" preserveAspectRatio="none">
              <line x1="2" y1="0" x2="2" y2="80" />
            </svg>
            <div className="bridge__team">
              <span className="bridge__team-label">{t.hybrid.diagramTeam}</span>
              <div className="bridge__people">
                {Array.from({ length: 6 }).map((_, i) => (
                  <span key={i} style={{ "--i": i } as React.CSSProperties} />
                ))}
              </div>
            </div>
          </GlowCard>
        </div>
      </section>

      {/* The other How-we-work topics, each on its own page */}
      <section className="section section--mist" aria-labelledby="more-title">
        <div className="container">
          <div className="section-head section-head--row">
            <div>
              <h2 id="more-title" className="section-title">
                {a.moreTitle}
              </h2>
              <p className="lead">{a.moreLead}</p>
            </div>
          </div>
          <ul className="topic-cards" data-reveal="stagger">
            {t.menu.approach
              .filter((m) => m.key !== "hybrid")
              .map((m, i) => {
                const photo = topicPhotos[m.key] ?? pagePhotos.approach;
                return (
                  <GlowCard as="li" key={m.key} className="topic-card" glowColor={(["yellow", "blue", "pink"] as const)[i % 3]} style={{ "--i": i } as React.CSSProperties}>
                    <span className="topic-card__photo">
                      <Image src={photo.src} alt="" fill sizes="(min-width: 960px) 400px, 100vw" className="topic-card__img" />
                    </span>
                    <span className="topic-card__body">
                      <Link href={menuHref(locale, m.key)} className="topic-card__title stretched-link">
                        {m.title}
                      </Link>
                      <span className="topic-card__text">{m.body}</span>
                      <span className="topic-card__more" aria-hidden="true">
                        <ArrowRight size={18} />
                      </span>
                    </span>
                  </GlowCard>
                );
              })}
          </ul>
        </div>
      </section>

      <FaqSection id="approach-faq" title={t.faqUi.title} lead={t.faqUi.lead} items={faqs.approach[locale]} />
    </>
  );
}
