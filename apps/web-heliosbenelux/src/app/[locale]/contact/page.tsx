import type { Metadata } from "next";
import { CallbackForm } from "@/components/forms/CallbackForm";
import { ContactForm } from "@/components/forms/ContactForm";
import { ArrowUpRight, Mail, Phone, Pin } from "@/components/Icons";
import { MediaHero } from "@/components/MediaHero";
import { pagePhotos } from "@/content/media";
import { getDictionary } from "@/content/dictionary";
import { faqs } from "@/content/faq";
import { FaqSection } from "@/components/FaqSection";
import { localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { company } from "@/lib/site";
import { OfficeMap } from "@/components/OfficeMap";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  return pageMetadata({ locale, key: "contact", title: t.nav.contact, description: t.contactPage.description });
}

/**
 * Contact: what happens next (three steps in one row), then two columns of equal height: the message
 * form on the left, the call-back form with the office details on the right. Tops and bottoms align.
 */
export default async function ContactPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  const c = t.contactPage;
  const mapsQuery = encodeURIComponent(`${company.address.street}, ${company.address.postalCode} ${company.address.city}`);

  return (
    <>
      <MediaHero photo={pagePhotos.contact} locale={locale} title={c.title} accent={c.titleAccent} lead={c.lead} crumbs={[{ href: localePath(locale, "home"), label: t.nav.home }, { label: t.nav.contact }]} crumbLabel={t.a11y.breadcrumb} />

      <section className="section contact-section">
        <div className="container contact-layout">
          <div className="contact-steps" aria-labelledby="contact-next">
            <h2 id="contact-next" className="contact-steps__title">
              {c.nextTitle}
            </h2>
            <ol className="contact-steps__list" data-reveal="stagger">
              {c.nextSteps.map((s, i) => (
                <li key={s.title} style={{ "--i": i } as React.CSSProperties}>
                  <span className="contact-steps__num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="contact-grid">
            <div id="bericht" className="panel contact-grid__form">
              <h2 className="panel__title">{c.formTitle}</h2>
              <ContactForm locale={locale} f={t.forms} />
            </div>

            <aside className="panel contact-grid__aside">
              <div>
                <h2 className="panel__title">{t.callback.title}</h2>
                <p className="panel__lead">{t.callback.body}</p>
                <CallbackForm locale={locale} f={t.forms} c={t.callback} />
              </div>

              <OfficeMap caption={c.mapCaption} place={company.address.city} />

              <div className="contact-office">
                <h2 className="panel__title">{c.office}</h2>
                <address className="contact-rows">
                  <a href={`https://www.openstreetmap.org/search?query=${mapsQuery}`} rel="noopener" target="_blank">
                    <Pin size={20} />
                    <span>
                      {company.legalName}
                      <br />
                      {company.address.street}, {company.address.postalCode} {company.address.city}
                      <span className="contact-rows__hint">
                        {c.directions}
                        <ArrowUpRight size={14} />
                      </span>
                    </span>
                  </a>
                  <a href={company.phone.href}>
                    <Phone size={20} />
                    <span>{company.phone.display}</span>
                  </a>
                  <a href={company.email.href}>
                    <Mail size={20} />
                    <span>{company.email.display}</span>
                  </a>
                </address>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <FaqSection id="contact-faq" title={t.faqUi.title} lead={t.faqUi.lead} items={faqs.contact[locale]} className="section section--flush-top" />
    </>
  );
}
