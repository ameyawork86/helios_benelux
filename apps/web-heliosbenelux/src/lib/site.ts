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

/** Proof-strip facts. All from the current site, pending the group facts sheet. */
export const facts = {
  startWeeks: { value: "3", verified: true }, // service promise, not a statistic
  yearsDutchMarket: { value: "17+", verified: false },
  engineers: { value: "210+", verified: false },
  countries: { value: "9", verified: false },
  revenueShare: { value: "7%", verified: false }, // TechBuddy offer (D13)
};

/** Sister brands for the shared "Part of Helios Group" footer. Swiss Helios left out until confirmed (D6). */
export const groupBrands = [
  { name: "Helios", url: "https://www.heliossolutions.co" },
  { name: "Helios Nordic", url: "https://www.nordichelios.com" },
  { name: "Marici", suffix: "a Helios company", url: "https://www.marici.io" },
  { name: "SOL BI", suffix: "by Helios", url: "https://www.solbi.ai" },
];

