import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/**
 * Search engines and AI assistants are welcome on production (GEO, docs/seo-aeo-geo-guide.md section 7):
 * the AI crawlers are named explicitly, so a later blanket rule cannot shut them out by accident.
 * Staging runs behind Cloudflare Access and sets NEXT_PUBLIC_SITE_URL to the staging host: nothing is crawled there.
 */
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  const isProduction = process.env.SITE_INDEXABLE === "true" && siteUrl === "https://www.heliosbenelux.nl";
  if (!isProduction) {
    return { rules: [{ userAgent: "*", disallow: "/" }], sitemap: `${siteUrl}/sitemap.xml` };
  }
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: aiCrawlers, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
