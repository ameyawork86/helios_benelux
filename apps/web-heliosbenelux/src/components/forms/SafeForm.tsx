"use client";

import { useEffect, useState, type FormHTMLAttributes } from "react";
import type { Locale } from "@/lib/i18n";

/** No personal fields can be submitted by GET before hydration or with JavaScript blocked. */
export function SafeForm({ locale, children, onSubmit, ...props }: Omit<FormHTMLAttributes<HTMLFormElement>, "action" | "method"> & { locale: Locale }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <form {...props} method="post" action="/api/leads" onSubmit={(event) => {
      event.preventDefault();
      if (ready) onSubmit?.(event);
    }}>
      <fieldset disabled={!ready} className="safe-form-fields">{children}</fieldset>
      {!ready && <p role="status">{locale === "nl"
        ? "Schakel JavaScript in om dit formulier te versturen. Je kunt ons ook bellen of e-mailen."
        : "Enable JavaScript to send this form. You can also contact us by phone or email."}</p>}
    </form>
  );
}
