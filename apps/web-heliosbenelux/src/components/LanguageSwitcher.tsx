"use client";

import Link from "@/components/SiteLink";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { localeNames, locales, switchLocalePath, type Locale } from "@/lib/i18n";

/**
 * Language menu: keeps the reader on the equivalent page in Dutch, English, French or German (PRD FR-G2).
 * A native <details> element, so it opens without JavaScript; with JavaScript it closes on Escape,
 * outside clicks and navigation.
 */
export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() ?? "/";
  const search = useSearchParams().toString();
  const [hash, setHash] = useState("");
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [pathname, search]);
  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);
  useEffect(() => {
    const close = (event: Event) => {
      const el = ref.current;
      if (!el?.open) return;
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !el.contains(event.target as Node)) el.open = false;
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, []);
  const suffix = `${search ? `?${search}` : ""}${hash}`;
  return (
    <details className="lang-menu" ref={ref}>
      <summary className="lang-switch" aria-label={label}>
        <span className="lang-switch__code" aria-hidden="true">
          {locale.toUpperCase()}
        </span>
        <span className="lang-switch__label">{localeNames[locale]}</span>
      </summary>
      <ul className="lang-menu__list">
        {locales.map((l) => (
          <li key={l}>
            <Link
              className="lang-menu__link"
              href={`${switchLocalePath(pathname, l)}${suffix}`}
              hrefLang={l}
              lang={l}
              aria-current={l === locale ? "true" : undefined}
            >
              <span className="lang-menu__code" aria-hidden="true">{l.toUpperCase()}</span>
              {localeNames[l]}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
