import { featuredSlugs, getCase } from "@/content/cases";
import type { Dictionary } from "@/content/dictionary";
import { casePhoto } from "@/content/media";
import { isServiceKey, localePath, type Locale } from "@/lib/i18n";
import { company } from "@/lib/site";
import { SiteHeader, type HeaderData } from "./SiteHeader";

/** Where each menu key points: every menu topic has its own page. */
export function menuHref(locale: Locale, key: string): string {
  if (isServiceKey(key)) return localePath(locale, "services", key);
  switch (key) {
    case "hybrid":
      return localePath(locale, "approach");
    case "process":
      return localePath(locale, "faster");
    case "builder":
      return localePath(locale, "builder");
    case "partner":
      return localePath(locale, "partner", "techbuddy");
    default:
      return localePath(locale, "home");
  }
}

export function Header({ locale, t }: { locale: Locale; t: Dictionary }) {
  const featured = getCase(featuredSlugs[0]);
  const data: HeaderData = {
    homeHref: localePath(locale, "home"),
    homeLabel: `Helios Benelux, ${t.nav.home}`,
    contactHref: localePath(locale, "contact"),
    groups: [
      {
        id: "services",
        label: t.nav.services,
        intro: t.menu.servicesIntro,
        overview: { href: localePath(locale, "services"), label: t.nav.servicesAll },
        links: t.menu.services.map((s) => ({ key: s.key, title: s.title, body: s.body, href: menuHref(locale, s.key) })),
      },
      {
        id: "approach",
        label: t.nav.approach,
        intro: t.menu.approachIntro,
        overview: { href: localePath(locale, "approach"), label: t.nav.approachAll },
        links: t.menu.approach.map((s) => ({ key: s.key, title: s.title, body: s.body, href: menuHref(locale, s.key) })),
      },
    ],
    links: [
      { href: localePath(locale, "work"), label: t.nav.work, priority: true },
      { href: localePath(locale, "insights"), label: t.nav.insights },
      { href: localePath(locale, "contact"), label: t.nav.contact, priority: true },
    ],
    featured: featured
      ? {
          label: t.menu.featured,
          title: featured.title[locale],
          industry: featured.industry[locale],
          metric: featured.metric ? `${featured.metric.value} ${featured.metric.label[locale]}` : undefined,
          href: localePath(locale, "work", featured.slug),
          photo: casePhoto(featured.slug),
          cta: t.menu.featuredCta,
        }
      : undefined,
    contact: {
      title: t.menu.contactTitle,
      phone: company.phone,
      email: company.email,
    },
    t: {
      cta: t.nav.cta,
      menu: t.a11y.menu,
      close: t.a11y.close,
      mainNav: t.a11y.mainNav,
    },
    lang: t.lang,
  };
  return <SiteHeader locale={locale} data={data} />;
}
