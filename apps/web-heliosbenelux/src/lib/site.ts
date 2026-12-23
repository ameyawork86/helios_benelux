/**
 * Company facts and contact details.
 *
 * PRD rule: every number on the site must come from the approved group facts sheet.
 * Until that sheet exists, values below are taken from the current heliosbenelux.nl and are
 * marked `verified: false`. Do not launch with unverified values (PRD D10, D11).
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.heliosbenelux.nl").replace(/\/$/, "");

export const company = {
  legalName: "Helios Benelux B.V.",
  brandName: "Helios Benelux",
  parent: { name: "Helios Solutions", url: "https://www.heliossolutions.co" },
  address: {
    street: "Edisonbaan 14a",
    postalCode: "3439 MN",
    city: "Nieuwegein",
    country: "NL",
    verified: false,
  },
  phone: { display: "+31 6 51 80 87 13", href: "tel:+31651808713", verified: false },
  // TODO(D11): move to a heliosbenelux.nl mailbox.
  email: { display: "info@heliosbenelux.nl", href: "mailto:info@heliosbenelux.nl", verified: false },
  kvk: "", // TODO(D11): KvK number
  vat: "", // TODO(D11): VAT number
  social: {
    linkedin: "https://www.linkedin.com/company/helios-solutions/",
  },
};

/**
 * Proof-strip facts. Confirmed against the Helios group facts sheet on 21 December 2026
 * (founded 2006 in Vadodara; first Dutch client 2008; 200+ engineers and specialists).
 */
export const facts = {
  startWeeks: { value: "3", verified: true }, // service promise, not a statistic
  yearsDutchMarket: { value: "18", verified: true }, // Dutch clients since 2008
  yearsGroup: { value: "20", verified: true }, // Helios founded in 2006
  engineers: { value: "200+", verified: true },
  countries: { value: "12", verified: true }, // the countries in clientCountries below
  revenueShare: { value: "7%", verified: false }, // TechBuddy offer (D13)
};

/** Countries with Helios group clients (group facts sheet). Named instead of counted on the site. */
export const clientCountries = {
  nl: ["Nederland", "België", "Luxemburg", "Duitsland", "Zwitserland", "het Verenigd Koninkrijk", "Zweden", "Noorwegen", "Denemarken", "Finland", "de Verenigde Staten", "Canada"],
  en: ["the Netherlands", "Belgium", "Luxembourg", "Germany", "Switzerland", "the United Kingdom", "Sweden", "Norway", "Denmark", "Finland", "the United States", "Canada"],
  fr: ["les Pays-Bas", "la Belgique", "le Luxembourg", "l'Allemagne", "la Suisse", "le Royaume-Uni", "la Suède", "la Norvège", "le Danemark", "la Finlande", "les États-Unis", "le Canada"],
  de: ["den Niederlanden", "Belgien", "Luxemburg", "Deutschland", "der Schweiz", "dem Vereinigten Königreich", "Schweden", "Norwegen", "Dänemark", "Finnland", "den USA", "Kanada"],
};

/** Sister brands for the shared "Part of Helios Group" footer (core five companies confirmed D6, 21 Dec 2026). */
export const groupBrands = [
  { name: "Helios Solutions", url: "https://www.heliossolutions.co" },
  { name: "Nordic Helios", url: "https://www.nordichelios.com" },
  { name: "Swiss Helios", url: "https://www.swisshelios.com" },
  { name: "Marici", suffix: "a Helios company", url: "https://www.marici.io" },
  { name: "SOL BI", suffix: "by Helios", url: "https://www.solbi.ai" },
];

