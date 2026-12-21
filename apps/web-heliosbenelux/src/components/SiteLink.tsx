"use client";

import NextLink from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";

export const NAVIGATION_START = "hb:navigation-start";
const warmed = new Map<string, number>();

/** Native Link navigation with full prefetch on intent, rather than fetching every page at startup. */
export default function SiteLink({ href, prefetch, onPointerEnter, onFocus, onTouchStart, onNavigate, ...props }: ComponentProps<typeof NextLink>) {
  const router = useRouter();
  const warm = () => {
    if (process.env.NODE_ENV !== "production" || prefetch === false || typeof href !== "string" || props.target || props.download) return;
    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin || url.pathname + url.search === window.location.pathname + window.location.search) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (connection?.saveData || ["slow-2g", "2g"].includes(connection?.effectiveType ?? "")) return;
    const key = url.pathname + url.search;
    if (Date.now() - (warmed.get(key) ?? 0) < 30_000) return;
    if (warmed.size >= 100) warmed.delete(warmed.keys().next().value!);
    warmed.set(key, Date.now());
    router.prefetch(key);
  };
  return <NextLink {...props} href={href} prefetch={prefetch ?? false}
    onPointerEnter={(event) => { onPointerEnter?.(event); warm(); }}
    onFocus={(event) => { onFocus?.(event); warm(); }}
    onTouchStart={(event) => { onTouchStart?.(event); warm(); }}
    onNavigate={(event) => {
      let cancelled = false;
      onNavigate?.({ preventDefault: () => { cancelled = true; event.preventDefault(); } });
      if (cancelled || typeof href !== "string") return;
      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname + url.search === window.location.pathname + window.location.search) return;
      warm();
      window.dispatchEvent(new CustomEvent(NAVIGATION_START, { detail: url.pathname + url.search }));
    }} />;
}
