import Image from "next/image";
import Link from "@/components/SiteLink";
import type { Insight } from "@/content/insights";
import { insightPhoto } from "@/content/media";
import { fill, type Dictionary } from "@/content/dictionary";
import { htmlLang, localePath, type Locale } from "@/lib/i18n";
import { ArrowRight, Clock } from "./Icons";
import { GlowCard } from "./ui/spotlight-card";

/** Dates are stored as yyyy-mm-dd and formatted in UTC so server and browser render the same text. */
export function formatDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(htmlLang[locale], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}

export function InsightMeta({ insight, locale, t }: { insight: Insight; locale: Locale; t: Dictionary["insights"] }) {
  return (
    <p className="insight-meta">
      <time dateTime={insight.date}>{formatDate(insight.date, locale)}</time>
      <span className="insight-meta__sep" aria-hidden="true" />
      <span className="insight-meta__read">
        <Clock size={15} />
        {fill(t.readTime, { n: insight.readMinutes })}
      </span>
    </p>
  );
}

export function InsightCard({ insight, locale, t, size = "md" }: { insight: Insight; locale: Locale; t: Dictionary["insights"]; size?: "md" | "lg" }) {
  return (
    <GlowCard as="article" className={`insight-card insight-card--${size}`}>
      <span className={`insight-card__art insight-card__art--${insight.category}`}>
        {/* Decorative: the title next to it says what the article is about. */}
        <Image
          src={insightPhoto(insight.slug, insight.category)}
          alt=""
          fill
          sizes={size === "lg" ? "(min-width: 900px) 55vw, 100vw" : "(min-width: 1100px) 380px, (min-width: 700px) 50vw, 100vw"}
          className="insight-card__img"
        />
      </span>
      <div className="insight-card__body">
        <p className="insight-card__tag">{t.categories[insight.category]}</p>
        <h3 className="insight-card__title">
          <Link href={localePath(locale, "insights", insight.slug)} className="stretched-link">
            {insight.title[locale]}
          </Link>
        </h3>
        <p className="insight-card__excerpt">{insight.excerpt[locale]}</p>
        <div className="insight-card__foot">
          <InsightMeta insight={insight} locale={locale} t={t} />
          <span className="insight-card__more" aria-hidden="true">
            <ArrowRight size={18} />
          </span>
        </div>
      </div>
    </GlowCard>
  );
}
