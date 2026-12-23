"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { NAVIGATION_START } from "./SiteLink";

/** Acknowledge uncached/slow navigations immediately while keeping the current page interactive. */
export function NavigationProgress({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const [pending, setPending] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => {
    const finish = () => { clearTimeout(timer.current); setPending(false); };
    const start = () => {
      clearTimeout(timer.current);
      setPending(true);
      // Failed/cancelled navigation must never leave a permanent progress indicator.
      timer.current = setTimeout(finish, 15_000);
    };
    window.addEventListener(NAVIGATION_START, start);
    window.addEventListener("popstate", finish);
    return () => { clearTimeout(timer.current); window.removeEventListener(NAVIGATION_START, start); window.removeEventListener("popstate", finish); };
  }, []);
  useEffect(() => { clearTimeout(timer.current); setPending(false); }, [pathname, search]);
  return pending ? <div className="navigation-progress" role="status">
    <span className="visually-hidden">{({ nl: "Pagina laden…", en: "Loading page…", fr: "Chargement de la page…", de: "Seite wird geladen…" } as const)[locale]}</span>
    <span className="navigation-progress__line" aria-hidden="true" />
  </div> : null;
}
