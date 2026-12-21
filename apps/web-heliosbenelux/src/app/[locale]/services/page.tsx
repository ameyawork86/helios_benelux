import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/SiteLink";
import { ArrowRight, Check, ServiceIcon } from "@/components/Icons";
import { MediaHero } from "@/components/MediaHero";
import { GlowCard } from "@/components/ui/spotlight-card";
import { getDictionary } from "@/content/dictionary";
import { pagePhotos, servicePhotos } from "@/content/media";
import { isServiceKey, localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  return pageMetadata({ locale, key: "services", title: t.nav.services, description: t.servicePages.description });
}

const glow = ["blue", "pink", "yellow", "blue"] as const;

export default async function ServicesPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  const p = t.servicePages;

  return (
    <>
      <MediaHero
        title={p.title} accent={p.titleAccent}
        lead={p.lead}
        photo={pagePhotos.services}
        locale={locale}
        crumbLabel={t.a11y.breadcrumb}
        crumbs={[{ href: localePath(locale, "home"), label: t.nav.home }, { label: t.nav.services }]}
      >
        <div className="btn-row">
          <Link href={localePath(locale, "builder")} className="btn btn--primary btn--lg">
            {t.hero.primary}
            <ArrowRight size={18} />
          </Link>
          <Link href={localePath(locale, "contact")} className="btn btn--secondary btn--lg">
            {t.nav.cta}
          </Link>
        </div>
      </MediaHero>

      <section className="section">
        <div className="container">
          <ul className="service-grid" data-reveal="stagger">
            {t.services.items.map((s, i) => {
              if (!isServiceKey(s.key)) return null;
              const photo = servicePhotos[s.key];
              return (
                <GlowCard as="li" key={s.key} className="service-card" glowColor={glow[i]} style={{ "--i": i } as React.CSSProperties}>
                  <div className="service-card__photo">
                    <Image src={photo.src} alt="" fill sizes="(min-width: 900px) 600px, 100vw" className="service-card__img" />
                    <span className="service-card__icon">
                      <ServiceIcon name={s.key} size={22} />
                    </span>
                  </div>
                  <div className="service-card__body">
                    <h2 className="service-card__title">
                      <Link href={localePath(locale, "services", s.key)} className="stretched-link">
                        {s.title}
                      </Link>
                    </h2>
                    <p className="service-card__lead">{s.lead}</p>
                    <ul className="service-card__points">
                      {s.points.map((pt) => (
                        <li key={pt}>
                          <Check size={16} />
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <span className="service-card__more" aria-hidden="true">
                      {p.view}
                      <ArrowRight size={16} />
                    </span>
                  </div>
                </GlowCard>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
