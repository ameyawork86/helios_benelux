import Image from "next/image";
import Link from "@/components/SiteLink";
import type { CaseStudy } from "@/content/cases";
import { casePhoto } from "@/content/media";
import type { Dictionary } from "@/content/dictionary";
import { localePath, type Locale } from "@/lib/i18n";
import { ArrowRight, ArrowUpRight } from "./Icons";
import { GlowCard } from "./ui/spotlight-card";

/**
 * Case cover: an illustrative photo of the field under a navy tint (so a key figure on top stays
 * readable), with a soft light in a logo colour. Decorative: the title next to it carries the meaning.
 */
export function CaseArt({
  seed,
  metric,
  className,
  sizes = "(min-width: 1100px) 400px, (min-width: 700px) 50vw, 100vw",
  priority = false,
}: {
  seed: string;
  metric?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const n = [...seed].reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  const variant = ["a", "b", "c", "d"][n % 4];
  return (
    <span className={`case-art case-art--${variant}${className ? ` ${className}` : ""}`} aria-hidden="true">
      <Image src={casePhoto(seed)} alt="" fill sizes={sizes} priority={priority} className="case-art__img" />
      <span className="case-art__light" />
      {metric && <span className="case-art__metric">{metric}</span>}
    </span>
  );
}

export function CaseCard({ c, locale, t }: { c: CaseStudy; locale: Locale; t: Dictionary["work"] }) {
  return (
    <GlowCard as="article" className="case-card">
      <CaseArt seed={c.slug} metric={c.metric?.value} />
      <div className="case-card__body">
        <p className="case-card__tag">{c.industry[locale]}</p>
        <h3 className="case-card__title">
          <Link href={localePath(locale, "work", c.slug)} className="stretched-link">
            {c.title[locale]}
          </Link>
        </h3>
        <p className="case-card__summary">{c.summary[locale]}</p>
        <span className="case-card__more" aria-hidden="true">
          {t.readMore}
          <ArrowRight size={16} />
        </span>
      </div>
    </GlowCard>
  );
}

export function ReferenceCard({ title, industry, url, label }: { title: string; industry: string; url: string; label: string }) {
  return (
    <GlowCard as="article" className="case-card case-card--reference">
      <div className="case-card__body">
        <p className="case-card__tag">{industry}</p>
        <h3 className="case-card__title">
          <a href={url} className="stretched-link" rel="noopener">
            {title}
          </a>
        </h3>
        <span className="case-card__more">
          {label}
          <ArrowUpRight size={16} />
        </span>
      </div>
    </GlowCard>
  );
}
