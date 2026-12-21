"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import type { Dictionary } from "@/content/dictionary";
import { htmlLang, type Locale } from "@/lib/i18n";
import { isEmail } from "@/lib/leads";
import { SafeForm } from "./SafeForm";
import { Check, Close, Minus, Plus } from "../Icons";
import { ConsentCheckbox, FormStatus, Honeypot, TextField } from "./fields";
import { Turnstile } from "./Turnstile";
import { formString, useLeadSubmit } from "./useLeadSubmit";

type RoleKey = keyof Dictionary["builder"]["roles"];
type Start = keyof Dictionary["builder"]["startOptions"];
type Mode = keyof Dictionary["builder"]["modes"];
type Row = { id: number; role: RoleKey; count: number; skills: string };

/** Weeks until the team can start, per start option. "3 weeks" is the Benelux service promise. */
const startWeeks: Record<Start, number> = { asap: 3, weeks: 3, flexible: 6 };

/**
 * Team-builder with a live estimate (PRD FR-H4, FR-F1).
 * Step 1: roles x headcount x skills. Step 2: start time and work mode. Step 3: contact details.
 * The estimate shows team composition and expected start; price on request (PRD D12 default).
 */
export function TeamBuilder({ locale, t, f }: { locale: Locale; t: Dictionary["builder"]; f: Dictionary["forms"] }) {
  const { submit, sending, status, setStatus, setTurnstileToken, turnstileKey } = useLeadSubmit(locale, f.error);
  const [step, setStep] = useState(0);
  const [rows, setRows] = useState<Row[]>([{ id: 1, role: "backend", count: 2, skills: "" }]);
  const [start, setStart] = useState<Start>("asap");
  const [mode, setMode] = useState<Mode>("remote");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [today, setToday] = useState<Date | null>(null);
  const nextId = useRef(2);
  const stepHeading = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);
  const uid = useId();

  useEffect(() => setToday(new Date()), []);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    stepHeading.current?.focus();
  }, [step]);

  const roleKeys = Object.keys(t.roles) as RoleKey[];
  const totalPeople = rows.reduce((sum, r) => sum + (r.count > 0 ? r.count : 0), 0);
  const expectedStart = today ? new Date(today.getTime() + startWeeks[start] * 7 * 24 * 3600 * 1000) : null;
  const dateText = expectedStart
    ? new Intl.DateTimeFormat(htmlLang[locale], { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Amsterdam" }).format(expectedStart)
    : "…";

  const update = (id: number, patch: Partial<Row>) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const addRow = () => {
    const unused = roleKeys.find((k) => !rows.some((r) => r.role === k)) ?? "fullstack";
    setRows((rs) => [...rs, { id: nextId.current++, role: unused, count: 1, skills: "" }]);
  };
  const removeRow = (id: number) => setRows((rs) => rs.filter((r) => r.id !== id));

  function goNext() {
    if (step === 0 && totalPeople < 1) {
      setErrors({ roles: f.errors.roles });
      return;
    }
    setErrors({});
    setStatus(undefined);
    setStep((s) => Math.min(s + 1, 2));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < 2) {
      goNext();
      return;
    }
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
    if (!expectedStart) { setStatus(f.invalid); return; }
    await submit({
      form: "builder",
      intent: "team",
      name: formString(data, "name"),
      email: formString(data, "email"),
      phone: formString(data, "phone"),
      company: formString(data, "company"),
      consent: true,
      details: {
        team: rows.filter((r) => r.count > 0).map(({ role, count, skills }) => ({ role, count, skills })),
        totalPeople,
        start,
        mode,
        expectedStart: new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Amsterdam", year: "numeric", month: "2-digit", day: "2-digit" }).format(expectedStart),
      },
      hp: formString(data, "hp"),
    });
  }

  return (
    <div className="builder">
      <SafeForm locale={locale} className="builder__form" onSubmit={onSubmit} noValidate>
        <ol className="stepper" aria-label={t.stepOf.replace("{n}", String(step + 1)).replace("{total}", "3")}>
          {t.steps.map((label, i) => (
            <li key={label} className={i === step ? "is-current" : i < step ? "is-done" : undefined} aria-current={i === step ? "step" : undefined}>
              <span className="stepper__num" aria-hidden="true">
                {i < step ? <Check size={14} /> : i + 1}
              </span>
              {label}
            </li>
          ))}
        </ol>
        <div className="stepper__track" aria-hidden="true">
          <span style={{ "--step": step / 2 } as React.CSSProperties} />
        </div>

        <h3 ref={stepHeading} tabIndex={-1} className="builder__step-title">
          {t.stepOf.replace("{n}", String(step + 1)).replace("{total}", "3")}: {t.steps[step]}
        </h3>

        {step === 0 && (
          <fieldset className="builder__roles">
            <legend className="visually-hidden">{t.steps[0]}</legend>
            {rows.map((row, i) => (
              <div className="role-row" key={row.id}>
                <div className="field">
                  <label className="field__label" htmlFor={`${uid}-role-${row.id}`}>
                    {t.role}
                  </label>
                  <select id={`${uid}-role-${row.id}`} value={row.role} onChange={(e) => update(row.id, { role: e.target.value as RoleKey })}>
                    {roleKeys.map((k) => (
                      <option key={k} value={k}>
                        {t.roles[k]}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field field--count">
                  <label className="field__label" htmlFor={`${uid}-count-${row.id}`}>
                    {t.count}
                  </label>
                  <div className="counter">
                    <button
                      type="button"
                      className="counter__btn"
                      aria-label={`${t.decrease}: ${t.roles[row.role]}`}
                      disabled={row.count <= 1}
                      onClick={() => update(row.id, { count: Math.max(1, row.count - 1) })}
                    >
                      <Minus size={16} />
                    </button>
                    <input
                      id={`${uid}-count-${row.id}`}
                      type="number"
                      min={1}
                      max={20}
                      inputMode="numeric"
                      value={row.count}
                      onChange={(e) => update(row.id, { count: Math.max(0, Math.min(20, Number(e.target.value) || 0)) })}
                    />
                    <button
                      type="button"
                      className="counter__btn"
                      aria-label={`${t.increase}: ${t.roles[row.role]}`}
                      disabled={row.count >= 20}
                      onClick={() => update(row.id, { count: Math.min(20, row.count + 1) })}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
                <div className="field field--skills">
                  <label className="field__label" htmlFor={`${uid}-skills-${row.id}`}>
                    {t.skills}
                  </label>
                  <input
                    id={`${uid}-skills-${row.id}`}
                    type="text"
                    maxLength={160}
                    placeholder={t.skillsPlaceholder}
                    value={row.skills}
                    onChange={(e) => update(row.id, { skills: e.target.value })}
                  />
                </div>
                {rows.length > 1 && (
                  <button type="button" className="role-row__remove" onClick={() => removeRow(row.id)} aria-label={`${t.remove}: ${t.roles[row.role]} (${i + 1})`}>
                    <Close size={18} />
                  </button>
                )}
              </div>
            ))}
            {rows.length < 8 && (
              <button type="button" className="btn btn--ghost builder__add" onClick={addRow}>
                <Plus size={18} />
                {t.addRole}
              </button>
            )}
            {errors.roles && <p className="field__error">{errors.roles}</p>}
          </fieldset>
        )}

        {step === 1 && (
          <>
            <fieldset className="choice-group">
              <legend className="field__label">{t.startLabel}</legend>
              {(Object.keys(t.startOptions) as Start[]).map((k) => (
                <label key={k} className="choice">
                  <input type="radio" name="start" value={k} checked={start === k} onChange={() => setStart(k)} />
                  <span>{t.startOptions[k]}</span>
                </label>
              ))}
            </fieldset>
            <fieldset className="choice-group">
              <legend className="field__label">{t.modeLabel}</legend>
              {(Object.keys(t.modes) as Mode[]).map((k) => (
                <label key={k} className="choice">
                  <input type="radio" name="mode" value={k} checked={mode === k} onChange={() => setMode(k)} />
                  <span>{t.modes[k]}</span>
                </label>
              ))}
            </fieldset>
          </>
        )}

        <fieldset className="builder__contact" hidden={step !== 2} disabled={step !== 2}>
            <div className="form__row">
              <TextField label={f.name} name="name" required autoComplete="name" error={errors.name} />
              <TextField label={f.email} name="email" type="email" required autoComplete="email" error={errors.email} />
            </div>
            <div className="form__row">
              <TextField label={f.company} name="company" autoComplete="organization" optionalLabel={f.optional} />
              <TextField label={f.phone} name="phone" type="tel" autoComplete="tel" optionalLabel={f.optional} />
            </div>
            <ConsentCheckbox locale={locale} f={f} error={errors.consent} />
            <Honeypot />
            {step === 2 && <Turnstile key={turnstileKey} onToken={setTurnstileToken} language={locale} />}
        </fieldset>

        <FormStatus message={status} />
        <div className="builder__nav">
          {step > 0 && (
            <button type="button" className="btn btn--secondary" onClick={() => setStep((s) => s - 1)}>
              {t.back}
            </button>
          )}
          {step < 2 ? (
            <button type="button" className="btn btn--primary" onClick={goNext}>
              {t.next}
            </button>
          ) : (
            <button type="submit" className="btn btn--primary" disabled={sending}>
              {sending ? f.sending : t.submit}
            </button>
          )}
        </div>
      </SafeForm>

      <aside className="builder__summary" aria-live="polite">
        <h3>{t.summaryTitle}</h3>
        {totalPeople > 0 ? (
          <>
            <p className="builder__total">
              <strong key={totalPeople} className="builder__count">
                {totalPeople}
              </strong>{" "}
              {t.people}
            </p>
            <ul className="builder__list">
              {rows
                .filter((r) => r.count > 0)
                .map((r) => (
                  <li key={r.id}>
                    <span>
                      {r.count} × {t.roles[r.role]}
                    </span>
                    {r.skills && <small>{r.skills}</small>}
                  </li>
                ))}
            </ul>
          </>
        ) : (
          <p>{t.summaryEmpty}</p>
        )}
        <p className="builder__lead">+ {t.summaryLead}</p>
        <dl className="builder__meta">
          <div>
            <dt>{t.summaryStart}</dt>
            <dd>{dateText}</dd>
          </div>
          <div>
            <dt>{t.modeLabel}</dt>
            <dd>{t.modes[mode]}</dd>
          </div>
        </dl>
        <p className="builder__price">{t.priceNote}</p>
      </aside>
    </div>
  );
}
