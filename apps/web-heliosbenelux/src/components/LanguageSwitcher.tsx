"use client";

import Link from "@/components/SiteLink";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { switchLocalePath, type Locale } from "@/lib/i18n";

/** Keeps the reader on the equivalent page in the other language (PRD FR-G2). */
export function LanguageSwitcher({ locale, label, ariaLabel, code }: { locale: Locale; label: string; ariaLabel: string; code: string }) {
  const pathname = usePathname() ?? "/";
  const search = useSearchParams().toString();
  const [hash, setHash] = useState("");
  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [pathname, search]);
  const target: Locale = locale === "nl" ? "en" : "nl";
  return (
    <Link
      className="lang-switch"
      href={`${switchLocalePath(pathname, target)}${search ? `?${search}` : ""}${hash}`}
      hrefLang={target}
      lang={target}
      aria-label={ariaLabel}
    >
      <span className="lang-switch__code" aria-hidden="true">
        {code}
      </span>
      <span className="lang-switch__label">{label}</span>
    </Link>
  );
}
