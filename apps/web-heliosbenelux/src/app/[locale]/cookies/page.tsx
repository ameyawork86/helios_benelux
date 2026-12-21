import type { Metadata } from "next";
import { legalPolicies, policyReady } from "@/content/legal";
import { LegalPage } from "@/components/LegalPage";
import { getDictionary } from "@/content/dictionary";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  return pageMetadata({ locale, key: "cookies", title: t.legal.cookies.title, description: t.legal.cookies.title, noindex: !policyReady(legalPolicies.cookies) });
}

export default async function CookiesPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  return <LegalPage policy="cookies" locale={locale} title={t.legal.cookies.title} sections={t.legal.cookies.sections} notice={t.legal.draftNotice} />;
}
