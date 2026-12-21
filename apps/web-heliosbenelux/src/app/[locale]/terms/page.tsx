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
  return pageMetadata({ locale, key: "terms", title: t.legal.terms.title, description: t.legal.terms.title, noindex: !policyReady(legalPolicies.terms) });
}

export default async function TermsPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  return <LegalPage policy="terms" locale={locale} title={t.legal.terms.title} sections={t.legal.terms.sections} notice={t.legal.draftNotice} />;
}
