import type { NextConfig } from "next";
import path from "node:path";
import { allowedImagePaths } from "./src/content/media";

const distDir = process.env.NEXT_DIST_DIR || ".next";
if (!/^\.next(?:-[a-z0-9-]+)?$/.test(distDir)) throw new Error("NEXT_DIST_DIR must be .next or .next-<name>; served/static roots are forbidden");

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  // HTML receives a per-request nonce policy in middleware. This baseline also protects other responses.
  { key: "Content-Security-Policy", value: "default-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Optional separate output folder, so a verification build never clobbers a running dev server's .next.
  distDir,
  outputFileTracingRoot: path.resolve(process.cwd(), "../.."),
  turbopack: { root: path.resolve(process.cwd(), "../..") },
  // Trailing slashes, letter case and legacy URLs are all normalised in src/middleware.ts,
  // so every old URL gets exactly one 301 (no chains).
  skipTrailingSlashRedirect: true,
  transpilePackages: ["@helios/brand-tokens"],
  // Stock photography (src/content/media.ts), resized and converted by next/image.
  images: {
    formats: ["image/webp"],
    dangerouslyAllowSVG: false,
    remotePatterns: allowedImagePaths.map((pathname) => ({ protocol: "https" as const, hostname: "images.unsplash.com", pathname, search: "?auto=format&fit=crop&w=2000&q=80" })),
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    // Old Yoast sitemaps contain a dot, so middleware skips them; handle them here.
    const oldSitemaps = [
      "/sitemap_index.xml",
      "/page-sitemap.xml",
      "/casestudy-sitemap.xml",
      "/casestudycategory-sitemap.xml",
      "/casestudy-technologies-sitemap.xml",
      "/wp-sitemap.xml",
    ];
    return oldSitemaps.map((source) => ({ source, destination: "/sitemap.xml", statusCode: 301 as const }));
  },
};

export default nextConfig;
