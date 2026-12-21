import type { Metadata, Viewport } from "next";
import { Inter, Montserrat, Source_Serif_4 } from "next/font/google";
import { notFound } from "next/navigation";
import "@helios/brand-tokens/benelux.css";
import "@/styles/globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ConsentBanner } from "@/components/ConsentBanner";
import { JsonLd } from "@/components/JsonLd";
import { NavigationProgress } from "@/components/NavigationProgress";
import { Motion } from "@/components/Motion";
import { GlowPointer } from "@/components/ui/glow-pointer";
import { SiteBackdrop } from "@/components/ui/SiteBackdrop";
import { getDictionary } from "@/content/dictionary";
import { legalPolicies, policyReady } from "@/content/legal";
import { htmlLang, isLocale, locales } from "@/lib/i18n";
import { ogImage, organizationJsonLd } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

// Editorial serif for headlines (optical sizes: tighter display cuts at large sizes), Inter for reading
// and interface text, Montserrat only for the logo wordmark (the logo's own lettering).
const serif = Source_Serif_4({ subsets: ["latin"], axes: ["opsz"], variable: "--font-serif", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter", display: "swap" });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "800"], variable: "--font-montserrat", display: "swap" });

// Fresh CSP nonces must be applied by the server on each HTML response.
export const dynamic = "force-dynamic";
export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: "#001520" };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t.meta.homeTitle, template: `%s | ${t.meta.siteName}` },
    description: t.meta.homeDescription,
    applicationName: t.meta.siteName,
    openGraph: { siteName: t.meta.siteName, type: "website", images: [ogImage(locale)] },
    twitter: { card: "summary_large_image", images: [ogImage(locale).url] },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <html lang={htmlLang[locale]} data-scroll-behavior="smooth" className={`${serif.variable} ${inter.variable} ${montserrat.variable}`} suppressHydrationWarning>
      {/* Extensions such as Grammarly can add body attributes before hydration. Descendant checks stay enabled. */}
      <body suppressHydrationWarning>
        <NavigationProgress locale={locale} />
        <SiteBackdrop />
        <a className="skip-link" href="#main">
          {t.a11y.skip}
        </a>
        <Header locale={locale} t={t} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer locale={locale} t={t} />
        <ConsentBanner locale={locale} t={t.consent} analyticsAllowed={policyReady(legalPolicies.cookies)} policyVersion={legalPolicies.cookies.version} />
        <Motion />
        <GlowPointer />
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
