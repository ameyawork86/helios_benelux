import type { Metadata } from "next";
import { PartnerForm } from "@/components/forms/PartnerForm";
import { ArrowRight, Check, IconBridge, IconHandshake } from "@/components/Icons";
import { MediaHero } from "@/components/MediaHero";
import { pagePhotos } from "@/content/media";
import { GlowCard } from "@/components/ui/spotlight-card";
import { getDictionary } from "@/content/dictionary";
import { localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  return pageMetadata({ locale, key: "partner", rest: ["techbuddy"], title: t.partnerPage.title, description: t.partnerPage.description });
}

export default async function PartnerPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  const p = t.partnerPage;
  const roleIcons = [IconBridge, IconHandshake];

  return (
    <>
      <MediaHero photo={pagePhotos.partner} locale={locale} title={p.title} accent={p.titleAccent} lead={p.lead} crumbs={[{ href: localePath(locale, "home"), label: t.nav.home }, { label: t.nav.partner }]} crumbLabel={t.a11y.breadcrumb}>
        <div className="btn-row">
          <a href="#aanmelden" className="btn btn--primary btn--lg">
            {p.formTitle}
            <ArrowRight size={18} />
          </a>
        </div>
      </MediaHero>

      <section className="section">
        <div className="container">
          <ul className="grid grid--2" data-reveal="stagger">
            {p.roles.map((r, i) => {
              const Icon = roleIcons[i] ?? IconBridge;
              return (
                <li key={r.title} style={{ "--i": i } as React.CSSProperties}>
                  <GlowCard as="article" className="role-card">
                    <span className="role-card__icon">
                      <Icon size={26} />
                    </span>
                    <p className="role-card__name">{r.title}</p>
                    <h2 className="role-card__title">{r.tagline}</h2>
                    <p>{r.body}</p>
                  </GlowCard>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section section--night section--tight">
        <div className="container share">
          <div className="share__main">
            <p className="share__value" data-count>
              {p.shareTitle}
            </p>
            <ul className="check-list check-list--inverse">
              {p.shareItems.map((i) => (
                <li key={i}>
                  <Check size={18} />
                  {i}
                </li>
              ))}
            </ul>
          </div>
          {/* How the share works, as a three-step flow with a pulse travelling along it */}
          <ol className="share-flow" data-reveal="stagger">
            {p.shareFlow.map((s, i) => (
              <li key={s} className="share-flow__step" style={{ "--i": i } as React.CSSProperties}>
                <span className="share-flow__num" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="share-flow__text">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container split split--top">
          <div>
            <h2 className="section-title">{p.whoTitle}</h2>
            <p className="lead">{p.whoBody}</p>
            <h3 className="tags-title">{p.industriesTitle}</h3>
            <ul className="tags tags--lg">
              {p.industries.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <h3 className="tags-title">{p.offeringsTitle}</h3>
            <ul className="tags tags--lg">
              {p.offerings.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
          <div id="aanmelden" className="panel">
            <h2 className="panel__title">{p.formTitle}</h2>
            <PartnerForm locale={locale} f={t.forms} p={p} />
          </div>
        </div>
      </section>
    </>
  );
}
