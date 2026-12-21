"use client";

import Link from "@/components/SiteLink";
import { useCallback, useEffect, useState } from "react";
import type { Dictionary } from "@/content/dictionary";
import { localePath, type Locale } from "@/lib/i18n";

/**
 * Opt-in consent (PRD FR-G6). Analytics (GTM) loads only after "accept".
 * Interim component until the shared group consent manager (packages/consent) exists.
 */
const STORAGE_KEY = "hb-consent-v1";
const OPEN_EVENT = "hb:open-consent";
type Choice = "accepted" | "rejected";
const memoryChoices = new Map<string, Choice>();

function readChoice(key: string): Choice | null {
  try {
    const value = window.localStorage.getItem(key);
    return value === "accepted" || value === "rejected" ? value : memoryChoices.get(key) ?? null;
  } catch { return memoryChoices.get(key) ?? null; }
}

function loadGtm(id: string) {
  if (document.getElementById("gtm-script")) return;
  const w = window as unknown as { dataLayer: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const s = document.createElement("script");
  s.id = "gtm-script";
  s.async = true;
  s.nonce = document.querySelector<HTMLScriptElement>("script[nonce]")?.nonce ?? "";
  s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
}

export function ConsentBanner({ locale, t, analyticsAllowed, policyVersion }: { locale: Locale; t: Dictionary["consent"]; analyticsAllowed: boolean; policyVersion: string }) {
  const [open, setOpen] = useState(false);
  const storageKey = `${STORAGE_KEY}:${policyVersion || "draft"}`;

  useEffect(() => {
    const stored = readChoice(storageKey);
    if (!stored) setOpen(true);
    if (analyticsAllowed && stored === "accepted" && process.env.NEXT_PUBLIC_GTM_ID) loadGtm(process.env.NEXT_PUBLIC_GTM_ID);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, [analyticsAllowed, storageKey]);

  const choose = useCallback((choice: Choice) => {
    memoryChoices.set(storageKey, choice);
    try { window.localStorage.setItem(storageKey, choice); } catch { /* Keep this document's explicit choice in memory. */ }
    setOpen(false);
    if (analyticsAllowed && choice === "accepted" && process.env.NEXT_PUBLIC_GTM_ID) loadGtm(process.env.NEXT_PUBLIC_GTM_ID);
    // Withdrawing consent after GTM has loaded needs a reload to unload the tags.
    if (choice === "rejected" && document.getElementById("gtm-script")) window.location.reload();
  }, [analyticsAllowed, storageKey]);

  if (!open) return null;
  return (
    <section className="consent" role="region" aria-label={t.title}>
      <div className="consent__inner">
        <h2 className="consent__title">{t.title}</h2>
        <p>
          {t.body}{" "}
          <Link href={localePath(locale, "cookies")}>{t.more}</Link>
        </p>
        <div className="consent__actions">
          {/* Equal prominence for both choices (Dutch DPA guidance). */}
          <button type="button" className="btn btn--secondary" onClick={() => choose("rejected")}>
            {t.reject}
          </button>
          <button type="button" className="btn btn--secondary" onClick={() => choose("accepted")}>
            {t.accept}
          </button>
        </div>
      </div>
    </section>
  );
}

export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button type="button" className="link-button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      {label}
    </button>
  );
}
