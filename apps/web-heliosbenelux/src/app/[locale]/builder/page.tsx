import type { Metadata } from "next";
import { TeamBuilder } from "@/components/forms/TeamBuilder";
import { MediaHero } from "@/components/MediaHero";
import { pagePhotos } from "@/content/media";
import { getDictionary } from "@/content/dictionary";
import { localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  return pageMetadata({ locale, key: "builder", title: t.builderPage.title, description: t.builderPage.description });
}

export default async function BuilderPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  return (
    <>
      <MediaHero photo={pagePhotos.builder} locale={locale}
        title={t.builder.title} accent={t.builder.titleAccent}
        lead={t.builder.lead}
        crumbLabel={t.a11y.breadcrumb}
        crumbs={[
          { href: localePath(locale, "home"), label: t.nav.home },
          { href: localePath(locale, "approach"), label: t.nav.approach },
          { label: t.builderPage.title },
        ]}
      />
      <section className="section">
        <div className="container">
          <TeamBuilder locale={locale} t={t.builder} f={t.forms} />
        </div>
      </section>
    </>
  );
}
