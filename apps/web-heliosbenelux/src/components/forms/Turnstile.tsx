"use client";

import { useEffect, useRef, useState } from "react";

type TurnstileApi = {
  render: (el: HTMLElement, opts: { sitekey: string; action: string; callback: (token: string) => void; language?: string; "expired-callback"?: () => void; "error-callback"?: () => void }) => string;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SCRIPT_ID = "cf-turnstile";
const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

/** Cloudflare Turnstile (PRD FR-G13). Renders nothing when no site key is configured (local development). */
const turnstileErrors: Record<string, string> = {
  nl: "De beveiligingscontrole kon niet laden. Vernieuw de pagina of neem telefonisch contact op.",
  en: "The security check could not load. Refresh the page or contact us by phone.",
  fr: "Le contrôle de sécurité n'a pas pu se charger. Actualisez la page ou contactez-nous par téléphone.",
  de: "Die Sicherheitsprüfung konnte nicht geladen werden. Laden Sie die Seite neu oder rufen Sie uns an.",
};

export function Turnstile({ onToken, language }: { onToken: (token: string) => void; language: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!siteKey || !ref.current) return;
    let widgetId: string | undefined;
    let active = true;
    let script: HTMLScriptElement | null = null;
    const fail = () => { if (active) { setFailed(true); onToken(""); } };
    const timeout = setTimeout(fail, 15_000);
    const el = ref.current;
    const render = () => {
      if (active && window.turnstile && el && !widgetId) {
        widgetId = window.turnstile.render(el, { sitekey: siteKey, action: "lead", callback: (token) => {
          if (active) { clearTimeout(timeout); setFailed(false); onToken(token); }
        }, language, "expired-callback": () => onToken(""), "error-callback": fail });
      }
    };
    if (window.turnstile) render();
    else {
      script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement("script");
        script.id = SCRIPT_ID;
        script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.nonce = document.querySelector<HTMLScriptElement>("script[nonce]")?.nonce ?? "";
        document.head.appendChild(script);
      }
      script.addEventListener("load", render);
      script.addEventListener("error", fail);
    }
    return () => {
      active = false;
      clearTimeout(timeout);
      script?.removeEventListener("load", render);
      script?.removeEventListener("error", fail);
      if (widgetId && window.turnstile) window.turnstile.remove(widgetId);
      onToken("");
    };
  }, [onToken, language]);

  if (!siteKey) return null;
  return <><div ref={ref} className="turnstile" />{failed && <p role="alert">{turnstileErrors[language] ?? turnstileErrors.en}</p>}</>;
}
