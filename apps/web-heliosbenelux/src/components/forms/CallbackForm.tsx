"use client";

import { useState, type FormEvent } from "react";
import type { Dictionary } from "@/content/dictionary";
import type { Locale } from "@/lib/i18n";
import { callbackSlots, isEmail } from "@/lib/leads";
import { SafeForm } from "./SafeForm";
import { ConsentCheckbox, FormStatus, Honeypot, SelectField, TextField } from "./fields";
import { Turnstile } from "./Turnstile";
import { formString, useLeadSubmit } from "./useLeadSubmit";

/** Callback request with unique time slots in Europe/Amsterdam (PRD FR-F3). */
export function CallbackForm({ locale, f, c }: { locale: Locale; f: Dictionary["forms"]; c: Dictionary["callback"] }) {
  const { submit, sending, status, setStatus, setTurnstileToken, turnstileKey } = useLeadSubmit(locale, f.error);
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    if (!formString(data, "name")) next.name = f.errors.required;
    if (!isEmail(formString(data, "email"))) next.email = f.errors.email;
    if (!formString(data, "phone")) next.phone = f.errors.required;
    if (!data.get("consent")) next.consent = f.errors.consent;
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus(f.invalid);
      return;
    }
    await submit({
      form: "callback",
      intent: "callback",
      name: formString(data, "name"),
      email: formString(data, "email"),
      phone: formString(data, "phone"),
      consent: true,
      details: { preferredSlot: formString(data, "slot") as typeof callbackSlots[number], timezone: "Europe/Amsterdam" },
      hp: formString(data, "hp"),
    });
  }

  return (
    <SafeForm locale={locale} className="form" onSubmit={onSubmit} noValidate>
      <div className="form__row form__row--pair">
        <TextField label={f.name} name="name" required autoComplete="name" error={errors.name} />
        <TextField label={f.email} name="email" type="email" required autoComplete="email" error={errors.email} />
      </div>
      <div className="form__row form__row--pair">
        <TextField label={f.phone} name="phone" type="tel" required autoComplete="tel" error={errors.phone} />
        <SelectField label={c.timeLabel} name="slot" required options={c.slots.map((s) => ({ value: s, label: s }))} />
      </div>
      <ConsentCheckbox locale={locale} f={f} error={errors.consent} />
      <Honeypot />
      <Turnstile key={turnstileKey} onToken={setTurnstileToken} language={locale} />
      <FormStatus message={status} />
      <button type="submit" className="btn btn--secondary form__submit" disabled={sending}>
        {sending ? f.sending : c.submit}
      </button>
    </SafeForm>
  );
}
