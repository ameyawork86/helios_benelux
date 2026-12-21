"use client";

import Link from "@/components/SiteLink";
import { usePathname } from "next/navigation";
import { ArrowRight } from "@/components/Icons";
import { SunHero } from "@/components/SunHero";

// not-found.tsx receives no params, so the locale comes from the URL.
const copy = {
  nl: { title: "Deze pagina bestaat niet", accent: "bestaat niet", body: "De pagina die je zoekt is verplaatst of bestaat niet meer.", home: "Naar de homepage", href: "/" },
  en: { title: "This page does not exist", accent: "does not exist", body: "The page you are looking for has moved or no longer exists.", home: "Go to the homepage", href: "/en" },
};

export default function NotFound() {
  const pathname = usePathname() ?? "/";
  const t = pathname === "/en" || pathname.startsWith("/en/") ? copy.en : copy.nl;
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
