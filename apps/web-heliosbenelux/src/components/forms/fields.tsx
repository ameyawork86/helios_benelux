"use client";

import Link from "@/components/SiteLink";
import { useId, type ReactNode } from "react";
import type { Dictionary } from "@/content/dictionary";
import { localePath, type Locale } from "@/lib/i18n";

type Base = { label: string; name: string; error?: string; hint?: string; required?: boolean; optionalLabel?: string };

function Label({ htmlFor, label, required, optionalLabel }: { htmlFor: string; label: string; required?: boolean; optionalLabel?: string }) {
  return (
    <label htmlFor={htmlFor} className="field__label">
      {label}
      {!required && optionalLabel && <span className="field__optional"> ({optionalLabel})</span>}
    </label>
  );
}

function Meta({ id, hint, error }: { id: string; hint?: string; error?: string }) {
  return (
    <>
      {hint && (
        <p id={`${id}-hint`} className="field__hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="field__error">
          {error}
        </p>
      )}
    </>
  );
}

const describedBy = (id: string, hint?: string, error?: string) =>
  [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;

export function TextField({
  label,
  name,
  error,
  hint,
  required,
  optionalLabel,
  type = "text",
  autoComplete,
  defaultValue,
  maxLength,
  placeholder,
}: Base & { type?: string; autoComplete?: string; defaultValue?: string; maxLength?: number; placeholder?: string }) {
  const id = useId();
  return (
    <div className={`field${error ? " field--error" : ""}`}>
      <Label htmlFor={id} label={label} required={required} optionalLabel={optionalLabel} />
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        maxLength={maxLength ?? ({ name: 120, email: 200, phone: 40, company: 160, website: 200, linkedin: 200 } as Record<string, number>)[name]}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
      />
      <Meta id={id} hint={hint} error={error} />
    </div>
  );
}

export function TextArea({ label, name, error, hint, required, optionalLabel, maxLength = 1000 }: Base & { maxLength?: number }) {
  const id = useId();
  return (
    <div className={`field${error ? " field--error" : ""}`}>
      <Label htmlFor={id} label={label} required={required} optionalLabel={optionalLabel} />
      <textarea
        id={id}
        name={name}
        rows={5}
        required={required}
        maxLength={maxLength}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
      />
      <Meta id={id} hint={hint} error={error} />
    </div>
  );
}

export function SelectField({
  label,
  name,
  options,
  error,
  required,
  optionalLabel,
  defaultValue,
}: Base & { options: { value: string; label: string }[]; defaultValue?: string }) {
  const id = useId();
  return (
    <div className={`field${error ? " field--error" : ""}`}>
      <Label htmlFor={id} label={label} required={required} optionalLabel={optionalLabel} />
      <select id={id} name={name} required={required} defaultValue={defaultValue} aria-invalid={error ? true : undefined} aria-describedby={describedBy(id, undefined, error)}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <Meta id={id} error={error} />
    </div>
  );
}

export function Checkbox({ name, children, error }: { name: string; children: ReactNode; error?: string }) {
  const id = useId();
  return (
    <div className={`check${error ? " field--error" : ""}`}>
      <input id={id} type="checkbox" name={name} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined} />
      <label htmlFor={id}>{children}</label>
      {error && (
        <p id={`${id}-error`} className="field__error">
          {error}
        </p>
      )}
    </div>
  );
}

export function ConsentCheckbox({ locale, f, error }: { locale: Locale; f: Dictionary["forms"]; error?: string }) {
  return (
    <Checkbox name="consent" error={error}>
      {f.consentBefore}
      <Link href={localePath(locale, "privacy")} target="_blank">
        {f.consentLink}
      </Link>
      {f.consentAfter}
    </Checkbox>
  );
}

/** Hidden from people, tempting for bots. */
export function Honeypot() {
  return (
    <div className="hp" aria-hidden="true">
      <label>
        Website URL
        <input type="text" name="hp" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function FormStatus({ message }: { message?: string }) {
  return (
    <p className="form-status" role="alert" aria-live="assertive">
      {message ?? ""}
    </p>
  );
}
