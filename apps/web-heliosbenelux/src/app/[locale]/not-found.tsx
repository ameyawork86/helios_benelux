"use client";

import Link from "@/components/SiteLink";
import { usePathname } from "next/navigation";
import { ArrowRight } from "@/components/Icons";
import { SunHero } from "@/components/SunHero";

// not-found.tsx receives no params, so the locale comes from the URL.
const copy = {
  nl: { title: "Deze pagina bestaat niet", accent: "bestaat niet", body: "De pagina die je zoekt is verplaatst of bestaat niet meer.", home: "Naar de homepage", href: "/" },
  en: { title: "This page does not exist", accent: "does not exist", body: "The page you are looking for has moved or no longer exists.", home: "Go to the homepage", href: "/en" },
  fr: { title: "Cette page n'existe pas", accent: "n'existe pas", body: "La page que vous cherchez a été déplacée ou n'existe plus.", home: "Aller à l'accueil", href: "/fr" },
  de: { title: "Diese Seite existiert nicht", accent: "existiert nicht", body: "Die gesuchte Seite wurde verschoben oder existiert nicht mehr.", home: "Zur Startseite", href: "/de" },
};

export default function NotFound() {
  const pathname = usePathname() ?? "/";
  const first = pathname.split("/")[1];
  const t = first === "en" || first === "fr" || first === "de" ? copy[first] : copy.nl;
  return (
    <SunHero
      title={t.title}
      accent={t.accent}
      lead={t.body}
      size="lg"
      eyebrow={
        <p className="page-hero__code" aria-hidden="true">
          404
        </p>
      }
    >
      <div className="btn-row">
        <Link href={t.href} className="btn btn--primary btn--lg">
          {t.home}
          <ArrowRight size={18} />
        </Link>
      </div>
    </SunHero>
  );
}
