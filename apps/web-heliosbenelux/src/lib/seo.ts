import type { Metadata } from "next";
import { htmlLang, localePath, locales, ogLocale, type Locale, type RouteKey } from "@/lib/i18n";
import { company, siteUrl } from "@/lib/site";

type PageMetaInput = {
  locale: Locale;
  key: RouteKey;
  rest?: string[];
  title: string;
  description: string;
  noindex?: boolean;
  /** Set false when the page only exists in one locale. */
  alternates?: boolean;
  /** Skip the "| Helios Benelux" title template (homepage titles already contain the brand). */
  absoluteTitle?: boolean;
};

/** The social preview image per locale (app/og-nl.png, og-en.png, og-fr.png, og-de.png). */
const ogAlt: Record<Locale, string> = {
  nl: "Helios Benelux: een Nederlandse tech lead, jouw eigen team, binnen 3 weken aan de slag",
  en: "Helios Benelux: a Dutch tech lead, your own team, up and running within 3 weeks",
  fr: "Helios Benelux : un responsable technique néerlandais, votre propre équipe, opérationnelle en 3 semaines",
  de: "Helios Benelux: ein niederländischer Tech Lead, Ihr eigenes Team, startklar in 3 Wochen",
};
export function ogImage(locale: Locale) {
  return {
    url: `${siteUrl}/og-${locale}.png`,
    width: 1200,
    height: 630,
    alt: ogAlt[locale],
  };
}

/** Canonical + hreflang (nl, en, fr, de, x-default) for every page (PRD FR-G2, FR-G11). */
export function pageMetadata({ locale, key, rest = [], title, description, noindex, alternates = true, absoluteTitle }: PageMetaInput): Metadata {
  const canonical = `${siteUrl}${localePath(locale, key, ...rest)}`;
  const languages: Record<string, string> = {};
  if (alternates) {
    for (const l of locales) languages[htmlLang[l]] = `${siteUrl}${localePath(l, key, ...rest)}`;
    languages["x-default"] = `${siteUrl}${localePath("nl", key, ...rest)}`;
  }
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical, languages },
    robots: noindex || process.env.SITE_INDEXABLE !== "true" ? { index: false, follow: true } : undefined,
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: company.brandName,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      type: "website",
      images: [ogImage(locale)],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage(locale).url],
    },
  };
}

/** Services and topics Helios Benelux is known for: the same names everywhere (entity consistency). */
const knowsAbout = [
  "Software development",
  "Remote development teams",
  "Hybrid outsourcing model",
  "Technical architecture",
  "Cloud migration",
  "DevOps",
  "CI/CD",
  "Legacy modernisation",
  "Power BI",
  "Data platforms",
  "Artificial intelligence",
  "Internet of Things",
  "SaaS product development",
  "Mobile app development",
  "E-commerce",
  "GDPR",
];

/** The company as a local professional service (on every page, from the root layout). */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${siteUrl}/#organization`,
    name: company.brandName,
    legalName: company.legalName,
    url: siteUrl,
    logo: `${siteUrl}/icon.png`,
    image: `${siteUrl}/icon.png`,
    description:
      "Helios Benelux delivers software development with Dutch leadership: a Dutch technical architect and project manager lead a remote engineering team that the client puts together. Also technical advice, AI and data, and legacy modernisation.",
    telephone: company.phone.href.replace("tel:", ""),
    email: company.email.display,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      postalCode: company.address.postalCode,
      addressLocality: company.address.city,
      addressCountry: company.address.country,
    },
    areaServed: [
      { "@type": "Country", name: "Netherlands" },
      { "@type": "Country", name: "Belgium" },
      { "@type": "Country", name: "Luxembourg" },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: company.phone.href.replace("tel:", ""),
      email: company.email.display,
      availableLanguage: ["nl", "en", "fr", "de"],
    },
    knowsAbout,
    parentOrganization: { "@type": "Organization", name: company.parent.name, url: company.parent.url },
    sameAs: [company.social.linkedin],
  };
}

/** The site itself, for the homepage. */
export function websiteJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: company.brandName,
    url: `${siteUrl}${localePath(locale, "home")}`,
    inLanguage: htmlLang[locale],
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}

/** FAQPage for a visible FAQ block (one per page). */
export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** A service page. */
export function serviceJsonLd({ name, description, path, locale }: { name: string; description: string; path: string; locale: Locale }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: name,
    description,
    url: `${siteUrl}${path}`,
    inLanguage: htmlLang[locale],
    provider: { "@id": `${siteUrl}/#organization` },
    areaServed: ["NL", "BE", "LU"],
  };
}

/** A case study as an article about the project. */
export function caseJsonLd({
  title,
  description,
  path,
  locale,
  industry,
  tech,
}: {
  title: string;
  description: string;
  path: string;
  locale: Locale;
  industry: string;
  tech: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `${siteUrl}${path}`,
    mainEntityOfPage: `${siteUrl}${path}`,
    inLanguage: htmlLang[locale],
    articleSection: industry,
    keywords: [industry, ...tech].join(", "),
    about: tech.map((t) => ({ "@type": "Thing", name: t })),
    author: { "@id": `${siteUrl}/#organization` },
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}
