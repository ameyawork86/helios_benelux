"use client";

import { useState, type FormEvent } from "react";
import type { Dictionary } from "@/content/dictionary";
import type { Locale } from "@/lib/i18n";
import { isEmail } from "@/lib/leads";
import { SafeForm } from "./SafeForm";
import { ConsentCheckbox, FormStatus, Honeypot, SelectField, TextArea, TextField } from "./fields";
import { Turnstile } from "./Turnstile";
import { formString, useLeadSubmit } from "./useLeadSubmit";

/** TechBuddy / channel-partner sign-up (PRD FR-P4, FR-F4). Replaces the "#" buttons on today's page. */
export function PartnerForm({ locale, f, p }: { locale: Locale; f: Dictionary["forms"]; p: Dictionary["partnerPage"] }) {
  const { submit, sending, status, setStatus, setTurnstileToken, turnstileKey } = useLeadSubmit(locale, f.error);
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    if (!formString(data, "name")) next.name = f.errors.required;
    if (!isEmail(formString(data, "email"))) next.email = f.errors.email;
    if (!data.get("consent")) next.consent = f.errors.consent;
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus(f.invalid);
      return;
    }
    await submit({
      form: "partner",
      intent: "partner",
      name: formString(data, "name"),
      email: formString(data, "email"),
      phone: formString(data, "phone"),
      message: formString(data, "experience"),
      consent: true,
      details: { partnerRole: formString(data, "role") as "techbuddy" | "channel", linkedin: formString(data, "linkedin") },
      hp: formString(data, "hp"),
    });
  }

  return (
    <SafeForm locale={locale} className="form" onSubmit={onSubmit} noValidate>
      <SelectField
        label={p.roleLabel}
        name="role"
        required
        options={Object.entries(p.roleOptions).map(([value, label]) => ({ value, label }))}
      />
      <div className="form__row">
        <TextField label={f.name} name="name" required autoComplete="name" error={errors.name} />
        <TextField label={f.email} name="email" type="email" required autoComplete="email" error={errors.email} />
      </div>
      <div className="form__row">
        <TextField label={f.phone} name="phone" type="tel" autoComplete="tel" optionalLabel={f.optional} />
        <TextField label={p.linkedin} name="linkedin" type="url" optionalLabel={f.optional} placeholder="https://www.linkedin.com/in/…" />
      </div>
      <TextArea label={p.experience} name="experience" hint={f.messageHint} optionalLabel={f.optional} />
      <ConsentCheckbox locale={locale} f={f} error={errors.consent} />
      <Honeypot />
      <Turnstile key={turnstileKey} onToken={setTurnstileToken} language={locale} />
      <FormStatus message={status} />
      <button type="submit" className="btn btn--primary" disabled={sending}>
        {sending ? f.sending : p.submit}
      </button>
    </SafeForm>
  );
}
