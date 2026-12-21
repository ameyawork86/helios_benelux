"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import type { Dictionary } from "@/content/dictionary";
import type { Locale } from "@/lib/i18n";
import { isEmail } from "@/lib/leads";
import { SafeForm } from "./SafeForm";
import { Checkbox, ConsentCheckbox, FormStatus, Honeypot, TextArea, TextField } from "./fields";
import { Turnstile } from "./Turnstile";
import { formString, useLeadSubmit } from "./useLeadSubmit";

const contactIntents = ["general", "team", "advies", "ai", "partner"] as const;
type ContactIntent = (typeof contactIntents)[number];

/** One contact form with an intent selector, replacing the four forms on today's page (PRD FR-C2, FR-F2). */
export function ContactForm({ locale, f }: { locale: Locale; f: Dictionary["forms"] }) {
  const { submit, sending, status, setStatus, setTurnstileToken, turnstileKey } = useLeadSubmit(locale, f.error);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [intent, setIntent] = useState<ContactIntent>("general");
  const intentId = useId();
  const searchParams = useSearchParams();

  // Let's Talk starters link here with ?intent=team|advies|ai.
  useEffect(() => {
    const fromUrl = searchParams.get("intent");
    setIntent(fromUrl && (contactIntents as readonly string[]).includes(fromUrl) ? fromUrl as ContactIntent : "general");
  }, [searchParams]);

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
      form: "contact",
      intent,
      name: formString(data, "name"),
      email: formString(data, "email"),
      phone: formString(data, "phone"),
      company: formString(data, "company"),
      website: formString(data, "website"),
      country: formString(data, "country"),
      message: formString(data, "message"),
      newsletter: Boolean(data.get("newsletter")),
      consent: true,
      hp: formString(data, "hp"),
    });
  }

  return (
    <SafeForm locale={locale} className="form" onSubmit={onSubmit} noValidate>
      {/* Intent as chips: one tap, all options visible (radio group underneath). */}
      <fieldset className="intent-chips">
        <legend className="field__label">{f.intentLabel}</legend>
        <div className="intent-chips__list">
          {contactIntents.map((i) => (
            <label key={i} className="intent-chip">
              <input type="radio" name="intent" value={i} checked={intent === i} onChange={() => setIntent(i)} />
              <span>{f.intents[i]}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="form__row">
        <TextField label={f.name} name="name" required autoComplete="name" error={errors.name} />
        <TextField label={f.email} name="email" type="email" required autoComplete="email" error={errors.email} />
      </div>
      <div className="form__row">
        <TextField label={f.company} name="company" autoComplete="organization" optionalLabel={f.optional} />
        <TextField label={f.phone} name="phone" type="tel" autoComplete="tel" optionalLabel={f.optional} />
      </div>
      <div className="form__row">
        <TextField label={f.website} name="website" type="url" autoComplete="url" optionalLabel={f.optional} />
        <div className="field">
          <label htmlFor={`${intentId}-country`} className="field__label">
            {f.country}
          </label>
          <select id={`${intentId}-country`} name="country" defaultValue="NL">
            {Object.entries(f.countries).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <TextArea label={f.message} name="message" hint={f.messageHint} optionalLabel={f.optional} />
      <Checkbox name="newsletter">{f.newsletter}</Checkbox>
      <ConsentCheckbox locale={locale} f={f} error={errors.consent} />
      <Honeypot />
      <Turnstile key={turnstileKey} onToken={setTurnstileToken} language={locale} />
      <FormStatus message={status} />
      <button type="submit" className="btn btn--primary btn--lg form__submit" disabled={sending} aria-busy={sending || undefined}>
        {sending && <span className="spinner" aria-hidden="true" />}
        {sending ? f.sending : f.submit}
      </button>
    </SafeForm>
  );
}
