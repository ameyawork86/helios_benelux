/**
 * Legacy URL plan for heliosbenelux.nl (PRD 6.3). Every old URL gets exactly one outcome:
 * a single 301 (legacyRedirects) or 410 Gone (isGone). Keys are normalised: lowercase, no trailing slash.
 */
import { localePath } from "@/lib/i18n";

const work = localePath("nl", "work");

/**
 * All 29 case stories of the old site. Each now has a page on heliosbenelux.nl: its own (same slug,
 * new path) or the merged story that took over its content (e-commerce, telematics). One 301 each,
 * no chains; a slug without a story falls back to the "Ons werk" overview.
 */
const legacyCaseSlugs = [
  "data-visualisation-using-powerbi",
  "smart-bike-renting-system",
  "optimization-of-vending-machine-management-software",
  "mobile-application-for-optimized-fleet-management",
  "iot-based-health-telemonitoring-application",
  "iot-enabled-concrete-temperature-strength-measurement-software",
  "iot-ai-based-software-for-cnc-machines",
  "e-commerce-platform-for-local-artisans",
  "cloud-based-erp-solution-for-child-care-centers",
  "ethereum-based-solution-for-luxury-watches",
  "e-commerce-platform-promotional-product",
  "application-for-medical-emergency-help",
  "web-based-email-service",
  "mobile-prepaid-card-processing-system",
  "cloud-based-solution-for-staff-augmentation-process",
  "platform-for-gdpr-compliance-integration",
  "platform-for-finding-doctors-appointment-scheduling",
  "maximizing-ecommerce-revenue-through-webshop-optimization",
  "mobile-application-for-taxi-booking",
  "iot-based-lock-access-system",
  "e-learning-platform",
  "ai-led-driver-behavioral-scorecards-to-improve-safety",
  "e-commerce-platform-customization",
  "communicator-application-for-fleet-drivers-and-managers",
  "an-online-platform-for-car-insurance",
  "webshop-upgrade-magento-1-to-magento-2",
  "ai-driven-car-recognition-system",
  "ai-blockchain-based-platform-for-empowering-football-transfers",
  "patient-identificatie-en-data-management-via-gebruik-van-blockchain",
];

// Keep the entire bilingual case-study corpus out of the middleware bundle.
// Routing tests verify these six merges against the authored case metadata.
const mergedCases: Record<string, string> = {
  "e-commerce-platform-promotional-product": "e-commerce-magento",
  "maximizing-ecommerce-revenue-through-webshop-optimization": "e-commerce-magento",
  "webshop-upgrade-magento-1-to-magento-2": "e-commerce-magento",
  "mobile-application-for-optimized-fleet-management": "telematics-fleet-management",
  "communicator-application-for-fleet-drivers-and-managers": "telematics-fleet-management",
  "ai-led-driver-behavioral-scorecards-to-improve-safety": "telematics-fleet-management",
};
const caseTarget = (slug: string) => localePath("nl", "work", Object.hasOwn(mergedCases, slug) ? mergedCases[slug] : slug);

export const legacyRedirects: Record<string, string> = {
  "/contact-us": localePath("nl", "contact"),
  "/channel-partner": localePath("nl", "partner", "techbuddy"),
  "/channel-partner/hs-techbuddy": localePath("nl", "partner", "techbuddy"),
  "/casestudy": work,
  // New-site convenience: the partner section has one page for now.
  [localePath("nl", "partner")]: localePath("nl", "partner", "techbuddy"),
  [localePath("en", "partner")]: localePath("en", "partner", "techbuddy"),
  ...Object.fromEntries(legacyCaseSlugs.map((s) => [`/casestudy/${s}`, caseTarget(s)])),
};

const goneExact = new Set<string>(["/contact-us-copy"]);
/** 77 empty taxonomy archives (/casestudies/<category>, /cs-technologies/<technology>). */
const gonePrefixes = ["/casestudies", "/cs-technologies"];
export function isGone(path: string): boolean {
  return goneExact.has(path) || gonePrefixes.some((p) => path === p || path.startsWith(`${p}/`));
}

export const goneHtml = `<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Pagina verwijderd | Helios Benelux</title>
<style>body{margin:0;font:17px/1.6 system-ui,sans-serif;color:#0b1f2a;background:#fff}main{max-width:640px;margin:12vh auto;padding:0 20px}h1{color:#00334c;font-size:34px;line-height:1.1}a{color:#c2410c;font-weight:600}p+p{margin-top:8px}</style></head>
<body><main><h1>Deze pagina bestaat niet meer</h1><p>We hebben onze website vernieuwd en deze pagina is bewust verwijderd.</p><p><a href="/">Naar de homepage</a> · <a href="/ons-werk">Bekijk ons werk</a> · <a href="/contact">Contact</a></p>
<hr style="border:0;border-top:1px solid #e3e8eb;margin:32px 0"><p lang="en"><strong>This page no longer exists.</strong> We have rebuilt our website and removed this page on purpose. <a href="/en">Go to the English homepage</a>.</p></main></body></html>`;
