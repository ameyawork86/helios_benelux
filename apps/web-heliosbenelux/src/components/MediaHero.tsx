import Image from "next/image";
import type { Photo } from "@/content/media";
import type { Locale } from "@/lib/i18n";
import { SunHero } from "./SunHero";

type Crumb = { href?: string; label: string };

/**
 * Page banner with a photo: the sunrise banner (SunHero) with the copy centred, and the page's photo as
 * a wide frame on the horizon, overlapping the point where the banner dissolves into the page.
 */
export function MediaHero({
  title,
  accent,
  lead,
  crumbs,
  crumbLabel,
  photo,
  locale,
  children,
}: {
  title: string;
  accent?: string;
  lead?: string;
  crumbs?: Crumb[];
  crumbLabel?: string;
  photo: Photo;
  locale: Locale;
  children?: React.ReactNode;
}) {
  return (
    <SunHero
      title={title}
      accent={accent}
      lead={lead}
      crumbs={crumbs}
      crumbLabel={crumbLabel}
      after={
        <div className="sun-hero__photo">
          <Image src={photo.src} alt={photo.alt[locale]} fill priority sizes="(min-width: 1180px) 1080px, 92vw" className="sun-hero__img" />
        </div>
      }
    >
      {children}
    </SunHero>
  );
}
