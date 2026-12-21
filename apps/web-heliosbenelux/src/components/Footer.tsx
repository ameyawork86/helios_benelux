import Link from "@/components/SiteLink";
import type { Dictionary } from "@/content/dictionary";
import { localePath, type Locale } from "@/lib/i18n";
import { company, groupBrands } from "@/lib/site";
import { CookieSettingsButton } from "./ConsentBanner";
import { FooterSketch } from "./FooterSketch";
import { menuHref } from "./Header";
import { ArrowRight, ArrowUp, ArrowUpRight, Mail, Phone, Pin } from "./Icons";
import { Logo, LogoMark } from "./Logo";
import { GlowBackground } from "./ui/background-components";

/**
 * Footer: one navy block. A slim call to action, then the logo and three link columns (services,
 * company, contact), a line sketch of the hybrid model, and a single bottom bar for legal links and the group brands.
 * Each piece of information appears once.
 */
export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  const year = new Date().getFullYear();
  const f = t.footer;
  const mapsQuery = encodeURIComponent(`${company.address.street}, ${company.address.postalCode} ${company.address.city}`);

  const companyLinks = [
    { href: localePath(locale, "approach"), label: t.nav.approach },
    { href: localePath(locale, "builder"), label: t.builderPage.title },
    { href: localePath(locale, "work"), label: t.nav.work },
    { href: localePath(locale, "insights"), label: t.nav.insights },
    { href: localePath(locale, "partner", "techbuddy"), label: t.nav.partner },
  ];

  return (
    <footer className="site-footer">
      <GlowBackground />

      <div className="container footer-cta" data-reveal="">
        <div>
          <h2 className="footer-cta__title">{f.ctaTitle}</h2>
          <p className="footer-cta__body">{f.ctaBody}</p>
        </div>
        <div className="btn-row footer-cta__actions">
          <Link href={localePath(locale, "contact")} className="btn btn--inverse btn--lg">
            {f.cta}
            <ArrowRight size={18} />
          </Link>
          <a href={company.phone.href} className="btn btn--ghost-inverse btn--lg">
            <Phone size={18} />
            {company.phone.display}
          </a>
        </div>
      </div>

      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Logo inverse />
          <p className="site-footer__tagline">{f.tagline}</p>
          <a href="#main" className="to-top" aria-label={t.a11y.backToTop}>
            <ArrowUp size={18} />
          </a>
        </div>

        <nav aria-label={f.servicesTitle}>
          <h2 className="site-footer__title">
            <Link href={localePath(locale, "services")}>{f.servicesTitle}</Link>
          </h2>
          <ul>
            {t.menu.services.map((s) => (
              <li key={s.key}>
                <Link href={menuHref(locale, s.key)}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={f.companyTitle}>
          <h2 className="site-footer__title">{f.companyTitle}</h2>
          <ul>
            {companyLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="site-footer__title">
            <Link href={localePath(locale, "contact")}>{f.contactTitle}</Link>
          </h2>
          <address className="site-footer__contact">
            <a href={`https://www.openstreetmap.org/search?query=${mapsQuery}`} rel="noopener" target="_blank">
              <Pin size={18} />
              <span>
                {company.address.street}
                <br />
                {company.address.postalCode} {company.address.city}
              </span>
            </a>
            <a href={company.phone.href}>
              <Phone size={18} />
              <span>{company.phone.display}</span>
            </a>
            <a href={company.email.href}>
              <Mail size={18} />
              <span>{company.email.display}</span>
            </a>
          </address>
          {(company.kvk || company.vat) && (
            <p className="site-footer__small">
              {company.kvk && `${f.kvk} ${company.kvk}`}
              {company.kvk && company.vat && ", "}
              {company.vat && `${f.vat} ${company.vat}`}
            </p>
          )}
        </div>
      </div>

      <div className="container site-footer__sketch">
        <FooterSketch placeLabel={company.address.city} teamLabel={t.hybrid.diagramTeam} />
      </div>

      <div className="site-footer__bottom">
        <div className="container site-footer__bar">
          <ul className="site-footer__legal">
            <li>
              <Link href={localePath(locale, "privacy")}>{f.privacy}</Link>
            </li>
            <li>
              <Link href={localePath(locale, "cookies")}>{f.cookies}</Link>
            </li>
            <li>
              <Link href={localePath(locale, "terms")}>{f.terms}</Link>
            </li>
            <li>
              <CookieSettingsButton label={f.cookieSettings} />
            </li>
            <li>
              <a href={company.social.linkedin} rel="noopener" target="_blank">
                LinkedIn
                <ArrowUpRight size={14} />
              </a>
            </li>
          </ul>
          <p className="site-footer__copy">
            © {year} {company.legalName.replace(/\.$/, "")}. {f.rights}
          </p>
        </div>

        {/* Shared "Part of Helios Group" component (delivery plan S3) */}
        <div className="container site-footer__bar site-footer__bar--group">
          <span className="group-bar__label">
            <LogoMark size={18} />
            {f.group}
          </span>
          <ul>
            {groupBrands.map((b) => (
              <li key={b.name}>
                <a href={b.url} rel="noopener">
                  {b.name}
                  {b.suffix && <span className="group-bar__suffix"> {b.suffix}</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
