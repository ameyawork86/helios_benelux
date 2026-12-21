import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import { ArrowRight, Check } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";
import { getDictionary } from "@/content/dictionary";
import { localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  return pageMetadata({ locale, key: "thanks", title: t.thanks.title, description: t.thanks.body, noindex: true });
}

export default async function ThanksPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  return (
    <PageHero title={t.thanks.title} accent={t.thanks.titleAccent} lead={t.thanks.body} size="lg">
      <span className="success-mark" aria-hidden="true">
        <Check size={30} />
      </span>
      <div className="btn-row">
        <Link href={localePath(locale, "work")} className="btn btn--primary btn--lg">
          {t.thanks.work}
          <ArrowRight size={18} />
        </Link>
        <Link href={localePath(locale, "home")} className="btn btn--secondary btn--lg">
          {t.thanks.home}
        </Link>
      </div>
    </PageHero>
  );
}
