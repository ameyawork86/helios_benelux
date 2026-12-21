import Link from "@/components/SiteLink";
import { Fragment, type CSSProperties, type ReactNode } from "react";

type Crumb = { href?: string; label: string };

/**
 * The banner of every page: a deep navy dawn with the copy centred, and below it a sun rising out of
 * the page (glowing rings and a horizon flare, after the reflect.app hero, but warm instead of a black
 * hole and without any land). The bottom of the banner dissolves into the light page, so banner and
 * first section run into each other without a hard edge.
 *
 * Keywords in the title are set in orange: pass them as `accent` (one phrase, or one per title line).
 * Without `accent` a phrase is picked from the title (see autoAccent).
 *
 * `after` sits on the horizon, overlapping the sunrise: the photo of the page, or on the homepage the
 * "How can we help?" card.
 */
export function SunHero({
  title,
  accent,
  lead,
  crumbs,
  crumbLabel,
  eyebrow,
  size = "md",
  after,
  children,
}: {
  title: string | string[];
  accent?: string | string[];
  lead?: string;
  crumbs?: Crumb[];
  crumbLabel?: string;
  eyebrow?: ReactNode;
  size?: "sm" | "md" | "lg";
  after?: ReactNode;
  children?: ReactNode;
}) {
  const lines = Array.isArray(title) ? title : [title];
  const accents = Array.isArray(accent) ? accent : lines.length === 1 && accent ? [accent] : [];
  const long = lines.join(" ").length > 56;

  return (
    <section className={`sun-hero sun-hero--${size}${after ? " sun-hero--has-after" : ""}`}>
      <div className="sun-hero__top">
        <Sky />
        <div className="container sun-hero__inner">
          {crumbs && crumbs.length > 0 && (
            <nav aria-label={crumbLabel} className="breadcrumb">
              <ol>
                {crumbs.map((c) => (
                  <li key={c.label} aria-current={c.href ? undefined : "page"}>
                    {c.href ? <Link href={c.href}>{c.label}</Link> : c.label}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          {eyebrow}
          <h1 className={`sun-hero__title${long ? " sun-hero__title--long" : ""}${lines.length > 1 ? " sun-hero__title--lines" : ""}`}>
            {lines.length > 1
              ? lines.map((line, i) => (
                  <span key={line} className="hero__line" style={{ "--i": i } as CSSProperties}>
                    <span>
                      <Accent text={line} accent={accents[i]} />
                    </span>
                  </span>
                ))
              : <Accent text={lines[0]} accent={accents[0] ?? autoAccent(lines[0])} />}
          </h1>
          {lead && <p className="sun-hero__lead">{lead}</p>}
          {children && <div className="sun-hero__extra">{children}</div>}
        </div>
        <Sunrise />
      </div>
      {after && <div className="container sun-hero__after">{after}</div>}
    </section>
  );
}

/** Wraps the first occurrence of `accent` in the orange keyword style. */
export function Accent({ text, accent }: { text: string; accent?: string }) {
  const at = accent ? text.indexOf(accent) : -1;
  if (!accent || at < 0) return <>{text}</>;
  return (
    <Fragment>
      {text.slice(0, at)}
      <span className="accent">{accent}</span>
      {text.slice(at + accent.length)}
    </Fragment>
  );
}

const SHORT = 3;

/**
 * A keyword phrase for titles that come from content (cases, articles, services): the part after a
 * colon or question when that is short, otherwise the last two words (three when the first of them is
 * a little word such as "aan" or "the"). Titles of three words or fewer are accented whole.
 */
export function autoAccent(title: string): string {
  const clean = title.replace(/[?.!]$/, "");
  const cut = Math.max(clean.lastIndexOf(": "), clean.lastIndexOf("? "));
  if (cut > 0) {
    const tail = clean.slice(cut + 2);
    if (tail.split(" ").length <= 5) return tail;
  }
  const words = clean.split(" ");
  if (words.length <= 3) return clean;
  let n = 2;
  if (words[words.length - n].length <= SHORT) n = 3;
  return words.slice(-n).join(" ");
}

/* ---------- Decoration (aria-hidden) ---------- */

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

/** A sparse field of stars in the upper sky; a few of them twinkle. */
const STARS = (() => {
  const r = rng(23);
  return Array.from({ length: 38 }, (_, i) => ({
    x: +(r() * 100).toFixed(2),
    y: +(4 + r() * 62).toFixed(2),
    s: +(0.6 + r() * 1.3).toFixed(2),
    o: +(0.18 + r() * 0.5).toFixed(2),
    t: i % 4 === 0,
    d: +(r() * 6).toFixed(2),
  }));
})();

function Sky() {
  return (
    <div className="sun-hero__sky" aria-hidden="true">
      {STARS.map((s, i) => (
        <span
          key={i}
          className={`sun-hero__star${s.t ? " is-twinkle" : ""}`}
          style={{ left: `${s.x}%`, top: `${s.y}%`, "--s": `${s.s}px`, "--o": s.o, "--d": `${s.d}s` } as CSSProperties}
        />
      ))}
    </div>
  );
}

function Sunrise() {
  return (
    <div className="sun-hero__horizon" aria-hidden="true">
      <div className="sun">
        <span className="sun__glow" />
        <span className="sun__orbit sun__orbit--a" />
        <span className="sun__orbit sun__orbit--b" />
        <span className="sun__corona" />
        <span className="sun__corona sun__corona--b" />
        <span className="sun__halo" />
        <span className="sun__disc">
          {/* Photosphere: granulation and faculae from SVG noise (see .sun__surface), turning very slowly */}
          <span className="sun__surface" />
          <span className="sun__limb" />
        </span>
      </div>
      <span className="sun-hero__flare" />
    </div>
  );
}
