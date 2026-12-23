import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import { notFound } from "next/navigation";
import { CaseCard } from "@/components/CaseCard";
import { FaqSection } from "@/components/FaqSection";
import { ArrowRight, ArrowUpRight, Check, ServiceIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { MediaHero } from "@/components/MediaHero";
import { ServiceMock } from "@/components/Mockups";
import { GlowCard } from "@/components/ui/spotlight-card";
import { getCase } from "@/content/cases";
import { fill, getDictionary } from "@/content/dictionary";
import { faqs } from "@/content/faq";
import { servicePhotos } from "@/content/media";
import { aiServices } from "@/content/ai-services";
import { isServiceKey, locales, localePath, serviceKeys, type Locale, type ServiceKey } from "@/lib/i18n";
import { serviceAction } from "@/lib/links";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; service: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((locale) => serviceKeys.map((service) => ({ locale, service })));
}

/** Published cases that show each service in practice. */
const relatedCases: Record<ServiceKey, string[]> = {
  team: ["web-based-email-service", "telematics-fleet-management", "smart-bike-renting-system"],
  advice: ["cloud-based-solution-for-staff-augmentation-process", "patient-identificatie-en-data-management-via-gebruik-van-blockchain", "platform-for-gdpr-compliance-integration"],
  ai: ["data-visualisation-using-powerbi", "iot-ai-based-software-for-cnc-machines", "ai-driven-car-recognition-system"],
  modernisation: ["cloud-based-solution-for-staff-augmentation-process", "e-commerce-magento", "web-based-email-service"],
};

const glowFor: Record<ServiceKey, "blue" | "pink" | "yellow"> = { team: "blue", advice: "pink", ai: "yellow", modernisation: "blue" };

function load(locale: Locale, key: string) {
  if (!isServiceKey(key)) return null;
  const t = getDictionary(locale);
  const item = t.services.items.find((s) => s.key === key);
  if (!item) return null;
  return { t, key, item, page: t.servicePages.items[key] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, service } = await params;
  const locale = raw as Locale;
  const d = load(locale, service);
  if (!d) return {};
  return pageMetadata({ locale, key: "services", rest: [d.key], title: d.item.title, description: d.page.description });
}

export default async function ServicePage({ params }: Props) {
  const { locale: raw, service } = await params;
  const locale = raw as Locale;
  const d = load(locale, service);
  if (!d) notFound();
  const { t, key, item, page } = d;
  const p = t.servicePages;
  const cases = relatedCases[key].map((s) => getCase(s)).filter((c) => c !== undefined);
  const others = t.services.items.filter((s) => s.key !== key && isServiceKey(s.key));

  return (
    <>
      <MediaHero
        title={item.title}
        lead={item.lead}
        photo={servicePhotos[key]}
        locale={locale}
        crumbLabel={t.a11y.breadcrumb}
        crumbs={[
          { href: localePath(locale, "home"), label: t.nav.home },
          { href: localePath(locale, "services"), label: t.nav.services },
          { label: item.title },
        ]}
      >
        <div className="btn-row">
          <Link href={serviceAction(locale, key)} className="btn btn--primary btn--lg">
            {item.cta}
            <ArrowRight size={18} />
          </Link>
          <Link href={localePath(locale, "contact")} className="btn btn--secondary btn--lg">
            {t.nav.cta}
          </Link>
        </div>
      </MediaHero>

      <section className="section">
        <div className="container split">
          <div>
            <h2 className="section-title">{p.includesTitle}</h2>
            <p className="lead">{page.intro}</p>
            <ul className="check-list service-detail__points" data-reveal="stagger">
              {item.points.map((pt, i) => (
                <li key={pt} style={{ "--i": i } as React.CSSProperties}>
                  <Check size={18} />
                  {pt}
                </li>
              ))}
            </ul>
            {key === "ai" && (
              <p className="solbi-line">
                {t.services.solbi}{" "}
                <a href="https://www.solbi.ai" rel="noopener">
                  {t.services.solbiLink}
                  <ArrowUpRight size={14} />
                </a>
              </p>
            )}
          </div>
          <GlowCard className="service-detail__visual" glowColor={glowFor[key]} data-reveal="">
            <ServiceMock kind={key} mock={item.mock} />
          </GlowCard>
        </div>
      </section>

      <section className="section section--mist">
        <div className="container">
          <div className="section-head section-head--row">
            <div>
              <h2 className="section-title">{p.benefitsTitle}</h2>
              <p className="lead">{p.benefitsLead}</p>
            </div>
          </div>
          <ul className="benefits" data-reveal="stagger">
            {page.benefits.map((b, i) => (
              <GlowCard as="li" key={b.title} className="benefit" glowColor={(["blue", "pink", "yellow"] as const)[i % 3]} style={{ "--i": i } as React.CSSProperties}>
                <span className="benefit__icon" aria-hidden="true">
                  <Check size={20} />
                </span>
                <h3 className="benefit__title">{b.title}</h3>
                <p className="benefit__body">{b.body}</p>
              </GlowCard>
            ))}
          </ul>
        </div>
      </section>

      {key === "ai" && (
        <section className="section" aria-labelledby="ai-services-title">
          <div className="container">
            <div className="section-head section-head--row">
              <div>
                <h2 className="section-title" id="ai-services-title">
                  {aiServices[locale].title}
                </h2>
                <p className="lead">{aiServices[locale].lead}</p>
              </div>
            </div>
            <ul className="benefits" data-reveal="stagger">
              {aiServices[locale].items.map((b, i) => (
                <GlowCard as="li" key={b.title} className="benefit" glowColor={(["blue", "pink", "yellow"] as const)[i % 3]} style={{ "--i": i } as React.CSSProperties}>
                  <span className="benefit__icon" aria-hidden="true">
                    <Check size={20} />
                  </span>
                  <h3 className="benefit__title">{b.title}</h3>
                  <p className="benefit__body">{b.body}</p>
                </GlowCard>
              ))}
            </ul>
          </div>
        </section>
      )}

      {cases.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head section-head--row">
              <div>
                <h2 className="section-title">{p.workTitle}</h2>
                <p className="lead">{t.work.homeLead}</p>
              </div>
              <Link href={localePath(locale, "work")} className="btn btn--secondary">
                {t.work.all}
                <ArrowRight size={18} />
              </Link>
            </div>
            <ul className="grid grid--3" data-reveal="stagger">
              {cases.map((c, i) => (
                <li key={c.slug} style={{ "--i": i } as React.CSSProperties}>
                  <CaseCard c={c} locale={locale} t={t.work} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <FaqSection id="service-faq" title={t.faqUi.title} lead={t.faqUi.lead} items={faqs[key][locale]} />

      <section className="section section--mist">
        <div className="container">
          <div className="section-head section-head--row">
            <div>
              <h2 className="section-title">{p.othersTitle}</h2>
              <p className="lead">{p.othersLead}</p>
            </div>
            <Link href={localePath(locale, "services")} className="btn btn--secondary">
              {t.nav.servicesAll}
              <ArrowRight size={18} />
            </Link>
          </div>
          <ul className="other-services" data-reveal="stagger">
            {others.map((o, i) => (
              <GlowCard as="li" key={o.key} className="other-service" style={{ "--i": i } as React.CSSProperties}>
                <span className="other-service__icon">
                  <ServiceIcon name={o.key} size={22} />
                </span>
                <span className="other-service__text">
                  <Link href={localePath(locale, "services", o.key)} className="other-service__title stretched-link">
                    {o.title}
                  </Link>
                  <span className="other-service__lead">{fill(p.more, { service: o.title })}</span>
                </span>
                <ArrowRight size={20} />
              </GlowCard>
            ))}
          </ul>
        </div>
      </section>

      <JsonLd data={serviceJsonLd({ name: item.title, description: page.description, path: localePath(locale, "services", key), locale })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: t.nav.home, path: localePath(locale, "home") },
          { name: t.nav.services, path: localePath(locale, "services") },
          { name: item.title, path: localePath(locale, "services", key) },
        ])}
      />
    </>
  );
}
