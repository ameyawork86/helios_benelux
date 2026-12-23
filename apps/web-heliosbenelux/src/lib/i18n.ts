/**
 * Locales and localised URL segments.
 *
 * Public URLs: Dutch at the root (/ons-werk/...), English under /en (/en/our-work/...), French under /fr
 * (/fr/nos-realisations/...) and German under /de (/de/referenzen/...). French and German serve buyers in
 * Belgium and Luxembourg (official languages there).
 * Internal routes: /[locale]/[routeKey]/... (folder names in src/app/[locale]/ are the route keys).
 * Middleware maps public -> internal; links map internal -> public with localePath().
 */
export const locales = ["nl", "en", "fr", "de"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "nl";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const routes = {
  home: { nl: "", en: "", fr: "", de: "" },
  services: { nl: "diensten", en: "services", fr: "services", de: "leistungen" },
  approach: { nl: "werkwijze", en: "approach", fr: "methode", de: "arbeitsweise" },
  faster: { nl: "waarom-sneller", en: "why-faster", fr: "pourquoi-plus-rapide", de: "warum-schneller" },
  builder: { nl: "team-samenstellen", en: "build-your-team", fr: "composer-votre-equipe", de: "team-zusammenstellen" },
  work: { nl: "ons-werk", en: "our-work", fr: "nos-realisations", de: "referenzen" },
  insights: { nl: "inzichten", en: "insights", fr: "articles", de: "einblicke" },
  contact: { nl: "contact", en: "contact", fr: "contact", de: "kontakt" },
  partner: { nl: "partner", en: "partner", fr: "partenaire", de: "partner" },
  privacy: { nl: "privacy", en: "privacy", fr: "confidentialite", de: "datenschutz" },
  cookies: { nl: "cookies", en: "cookies", fr: "cookies", de: "cookies" },
  terms: { nl: "voorwaarden", en: "terms", fr: "conditions", de: "nutzungsbedingungen" },
  thanks: { nl: "bedankt", en: "thank-you", fr: "merci", de: "danke" },
} as const;

export type RouteKey = keyof typeof routes;
const routeKeys = Object.keys(routes) as RouteKey[];

/**
 * Service detail pages have localised slugs: /diensten/team-op-afstand and /en/services/remote-team are
 * the same page. Internally (folder param, links, language switch) a service is its key.
 */
export const serviceKeys = ["team", "advice", "ai", "modernisation"] as const;
export type ServiceKey = (typeof serviceKeys)[number];
export const serviceSlugs: Record<ServiceKey, Record<Locale, string>> = {
  team: { nl: "team-op-afstand", en: "remote-team", fr: "equipe-a-distance", de: "remote-team" },
  advice: { nl: "technisch-advies", en: "technical-advice", fr: "conseil-technique", de: "technische-beratung" },
  ai: { nl: "ai-en-data", en: "ai-and-data", fr: "ia-et-donnees", de: "ki-und-daten" },
  modernisation: { nl: "modernisering", en: "modernisation", fr: "modernisation", de: "modernisierung" },
};
export function isServiceKey(value: string): value is ServiceKey {
  return (serviceKeys as readonly string[]).includes(value);
}

/** Rest segments with service keys turned into the locale's slug. */
function localiseRest(key: RouteKey, rest: string[], locale: Locale): string[] {
  if (key !== "services" || !rest[0] || !isServiceKey(rest[0])) return rest;
  return [serviceSlugs[rest[0]][locale], ...rest.slice(1)];
}

/**
 * Rest segments with a service slug turned back into its key. With a locale only that locale's slug
 * counts (public URLs: anything else 404s, so there is one URL per page); without one, a key or any
 * locale's slug is accepted (paths that may be internal or public).
 */
function keyedRest(key: RouteKey, rest: string[], locale?: Locale): string[] {
  if (key !== "services" || !rest[0]) return rest;
  const [first, ...more] = rest;
  if (!locale && isServiceKey(first)) return rest;
  const found = serviceKeys.find((k) => (locale ? serviceSlugs[k][locale] === first : Object.values(serviceSlugs[k]).includes(first)));
  return found ? [found, ...more] : ["_unknown"];
}

/** Public path for a route in a locale, e.g. localePath("en", "work", "slug") -> "/en/our-work/slug". */
export function localePath(locale: Locale, key: RouteKey, ...rest: string[]): string {
  const parts = [routes[key][locale], ...localiseRest(key, rest, locale)].filter(Boolean);
  const prefix = locale === defaultLocale ? "" : `/${locale}`;
  const path = `${prefix}${parts.length ? `/${parts.join("/")}` : ""}`;
  return path || "/";
}

export type ParsedPath = { locale: Locale; key: RouteKey | null; rest: string[] };

/** Parse a normalised public path (lowercase, no trailing slash). */
export function parsePublicPath(pathname: string): ParsedPath {
  const segments = pathname.split("/").filter(Boolean);
  let locale: Locale = defaultLocale;
  if (segments[0] && segments[0] !== defaultLocale && isLocale(segments[0])) {
    locale = segments[0];
    segments.shift();
  }
  if (segments.length === 0) return { locale, key: "home", rest: [] };
  const [first, ...rest] = segments;
  const key = routeKeys.find((k) => k !== "home" && routes[k][locale] === first) ?? null;
  return { locale, key, rest: key ? keyedRest(key, rest, locale) : segments };
}

/** Internal app path for a parsed public path. Unknown paths go to a private segment that 404s. */
export function internalPath({ locale, key, rest }: ParsedPath): string {
  if (!key) return `/${locale}/_unknown`;
  const parts = [key === "home" ? "" : key, ...rest].filter(Boolean);
  return `/${locale}${parts.length ? `/${parts.join("/")}` : ""}`;
}

/**
 * Accepts a public path or an internal /[locale]/[routeKey]/... path. usePathname() returns the internal
 * path during static prerender and the public path in the browser; both must give the same answer.
 * Safe because every public segment that equals a route-key name maps to that same route.
 */
export function parseAnyPath(pathname: string): ParsedPath {
  const clean = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  const segs = clean.split("/").filter(Boolean);
  const first = segs[0];
  if (first && isLocale(first)) {
    const k = segs[1];
    if (!k) return { locale: first, key: "home", rest: [] };
    if (k !== "home" && Object.hasOwn(routes, k)) return { locale: first, key: k as RouteKey, rest: keyedRest(k as RouteKey, segs.slice(2)) };
  }
  return parsePublicPath(clean);
}

/** Public path of whatever usePathname() returned (internal or public). */
export function currentPublicPath(pathname: string): string | null {
  const p = parseAnyPath(pathname);
  return p.key ? localePath(p.locale, p.key, ...p.rest) : null;
}

/** Equivalent public path in another locale (used by the language switcher). */
export function switchLocalePath(pathname: string, target: Locale): string {
  const parsed = parseAnyPath(pathname);
  if (!parsed.key) return localePath(target, "home");
  return localePath(target, parsed.key, ...parsed.rest);
}

export const htmlLang: Record<Locale, string> = { nl: "nl-NL", en: "en", fr: "fr", de: "de" };

/** Each language named in itself, for the language menu. */
export const localeNames: Record<Locale, string> = { nl: "Nederlands", en: "English", fr: "Français", de: "Deutsch" };

/** Open Graph locale codes. */
export const ogLocale: Record<Locale, string> = { nl: "nl_NL", en: "en_GB", fr: "fr_BE", de: "de_DE" };

/** Resolve known internal/translated aliases directly to the one public URL for a page. */
export function canonicalPublicPath(pathname: string): string {
  let clean = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  while (clean === "/nl" || clean.startsWith("/nl/")) clean = clean.slice(3) || "/";
  const segments = clean.split("/").filter(Boolean);
  const first0 = segments[0];
  const locale: Locale = first0 && first0 !== defaultLocale && isLocale(first0) ? first0 : defaultLocale;
  if (locale !== defaultLocale) segments.shift();
  if (!segments.length) return localePath(locale, "home");
  const [first, ...rest] = segments;
  const key = routeKeys.find((k) => k !== "home" && (k === first || Object.values(routes[k]).some((slug) => slug === first)));
  if (!key) return clean;
  if (key === "services" && rest.length) {
    const service = serviceKeys.find((s) => s === rest[0] || Object.values(serviceSlugs[s]).includes(rest[0]));
    if (!service) return clean;
    rest[0] = service;
  }
  if (key === "partner" && !rest.length) rest.push("techbuddy");
  return localePath(locale, key, ...rest);
}
