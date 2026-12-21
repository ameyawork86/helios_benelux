import type { MetadataRoute } from "next";
import { publishedCases } from "@/content/cases";
import { insights } from "@/content/insights";
import { htmlLang, localePath, locales, serviceKeys, type RouteKey } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

/** Indexable pages only (legal drafts and thank-you are noindex). Each entry carries its hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const reviewed = insights.filter((i) => i.reviewed);
  const pages: { key: RouteKey; rest?: string[]; priority: number }[] = [
    { key: "home", priority: 1 },
    { key: "services", priority: 0.9 },
    ...serviceKeys.map((s) => ({ key: "services" as const, rest: [s], priority: 0.8 })),
    { key: "approach", priority: 0.8 },
    { key: "faster", priority: 0.7 },
    { key: "builder", priority: 0.8 },
    { key: "work", priority: 0.8 },
    { key: "contact", priority: 0.8 },
    { key: "partner", rest: ["techbuddy"], priority: 0.6 },
    ...publishedCases.map((c) => ({ key: "work" as const, rest: [c.slug], priority: 0.7 })),
    // Insights join the sitemap article by article, once marketing marks them reviewed.
    ...(reviewed.length ? [{ key: "insights" as const, priority: 0.6 }] : []),
    ...reviewed.map((i) => ({ key: "insights" as const, rest: [i.slug], priority: 0.5 })),
  ];

  return pages.flatMap(({ key, rest = [], priority }) =>
    locales.map((locale) => ({
      url: `${siteUrl}${localePath(locale, key, ...rest)}`,
      priority,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [htmlLang[l], `${siteUrl}${localePath(l, key, ...rest)}`])),
      },
    })),
  );
}
