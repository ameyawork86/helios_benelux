"use client";

import Image from "next/image";
import Link from "@/components/SiteLink";
import { useEffect, useRef } from "react";
import type { Dictionary } from "@/content/dictionary";
import { facts } from "@/lib/site";
import { ArrowRight, Check, Pin } from "./Icons";

type B = Dictionary["bento"];

/** Where each item lands, relative to the centre: x/y in % of the viewport, d = start angle (deg),
 *  k = start radius factor, sc = card scale. */
type Orbit = { x: number; y: number; d: number; k: number; sc?: number };

const PHOTO_ORBITS: (Orbit & { w: string; ar: string })[] = [
  { x: -35, y: -30, d: -70, k: 1.35, w: "clamp(150px, 16vw, 240px)", ar: "4 / 5" },
  { x: 19, y: -28, d: -90, k: 1.4, w: "clamp(150px, 16vw, 236px)", ar: "1 / 1" },
  { x: 19, y: 31, d: -60, k: 1.3, w: "clamp(130px, 13vw, 190px)", ar: "5 / 6" },
];

const CARD_ORBITS: Record<"weeks" | "choose" | "contact" | "office" | "sprint" | "scale", Orbit> = {
  weeks: { x: -22, y: -23, d: -95, k: 1.4, sc: 0.92 },
  office: { x: 1, y: -33, d: -85, k: 1.4, sc: 0.84 },
  choose: { x: 33, y: -5, d: -70, k: 1.35, sc: 0.9 },
  contact: { x: -36, y: 9, d: -80, k: 1.35, sc: 0.86 },
  sprint: { x: -21, y: 30, d: -110, k: 1.45, sc: 0.86 },
  scale: { x: 36, y: 29, d: -65, k: 1.35, sc: 0.84 },
};

const orbitData = (o: Orbit, photo = false) => ({
  "data-x": o.x,
  "data-y": o.y,
  "data-d": o.d,
  "data-k": o.k,
  "data-sc": o.sc ?? 1,
  "data-photo": photo ? "1" : undefined,
});

/**
 * "Why teams start faster" as a pinned stage (after the statement section on zaindesignstudio.com).
 *
 * On a laptop or desktop the section pins for about 2.7 screens. While it scrolls, photos and the six
 * reason cards spiral out from behind the headline to their places around it (eased scroll, smootherstep
 * curve, photos zooming from 1.8x to 1x); the headline then hands over to the standfirst and its button.
 * Once the cards land (.is-in), their small loops play.
 *
 * On phones, with reduced motion, or without JS, it is a calm static layout: the copy, then the cards
 * in a grid (photos left out). Cards stay readable text in every mode.
 */
export function Bento({
  b,
  title,
  lead,
  cta,
  headingId,
  photos,
}: {
  b: B;
  title: string;
  lead: string;
  cta?: { href: string; label: string };
  headingId: string;
  photos: string[];
}) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const wide = matchMedia("(min-width: 861px)");
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const pin = el.querySelector<HTMLElement>(".stage__pin")!;
    const orbs = [...el.querySelectorAll<HTMLElement>(".stage__orb")].map((o) => ({
      el: o,
      x: +o.dataset.x!,
      y: +o.dataset.y!,
      d: +o.dataset.d!,
      k: +o.dataset.k!,
      sc: +(o.dataset.sc || 1),
      photo: o.dataset.photo === "1",
      img: o.querySelector<HTMLElement>("img"),
    }));

    const clamp01 = (v: number, a: number, z: number) => Math.max(0, Math.min(1, (v - a) / (z - a)));
    const smoother = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
    let ys = scrollY;
    let raf = 0;
    let live = false;
    let io: IntersectionObserver | null = null;

    const render = (y: number) => {
      const vh = innerHeight;
      const vw = innerWidth;
      const top = el.getBoundingClientRect().top + scrollY;
      const span = el.offsetHeight - vh;
      if (y < top - vh * 1.3 || y > top + span + vh * 0.6) return;
      const g = smoother(clamp01(y, top - vh * 0.85, top + span * 0.4));
      const drift = clamp01(y, top + span * 0.4, top + span) * 6;
      const fk = Math.min(1, Math.max(0.72, vw / 1440), vh / 860);
      for (const o of orbs) {
        const s = (0.15 + 0.85 * g) * (o.photo ? 1 : fk * o.sc);
        const a = ((o.d * (1 - g) + drift) * Math.PI) / 180;
        const r = o.k + (1 - o.k) * g;
        const X = ((o.x * vw) / 100) * r;
        const Y = ((o.y * vh) / 100) * r;
        const cx = X * Math.cos(a) - Y * Math.sin(a);
        const cy = X * Math.sin(a) + Y * Math.cos(a);
        o.el.style.transform = `translate3d(calc(-50% + ${cx.toFixed(1)}px), calc(-50% + ${cy.toFixed(1)}px), 0) scale(${s.toFixed(4)})`;
        if (o.img) o.img.style.setProperty("--z", (1 + 0.8 * (1 - g)).toFixed(4));
      }
      el.classList.toggle("is-in", g > 0.94);
      const ai = clamp01(y, top - vh * 0.1, top + span * 0.12);
      const ao = clamp01(y, top + span * 0.5, top + span * 0.62);
      const bi = clamp01(y, top + span * 0.6, top + span * 0.74);
      pin.style.setProperty("--a", (ai * (1 - ao)).toFixed(3));
      pin.style.setProperty("--ay", `${(30 * (1 - ai) - 48 * ao).toFixed(1)}px`);
      pin.style.setProperty("--b", bi.toFixed(3));
      pin.style.setProperty("--by", `${(24 * (1 - bi)).toFixed(1)}px`);
      pin.classList.toggle("b-on", bi > 0.5);
    };

    // Eased scroll: move 12% of the remaining distance per frame, like the reference
    const tick = () => {
      const d = scrollY - ys;
      ys = Math.abs(d) < 0.5 ? scrollY : ys + d * 0.12;
      render(ys);
      raf = ys !== scrollY ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (live && !raf) raf = requestAnimationFrame(tick);
    };

    const setup = () => {
      live = wide.matches && !still.matches;
      el.toggleAttribute("data-live", live);
      io?.disconnect();
      io = null;
      if (live) {
        ys = scrollY;
        render(ys);
      } else {
        for (const o of orbs) {
          o.el.style.transform = "";
          o.img?.style.removeProperty("--z");
        }
        pin.style.cssText = "";
        // Static layout: start the card loops once the grid is in view
        io = new IntersectionObserver(
          ([e]) => {
            if (e.isIntersecting) {
              el.classList.add("is-in");
              io?.disconnect();
            }
          },
          { threshold: 0.2 },
        );
        io.observe(el);
      }
    };

    setup();
    addEventListener("scroll", kick, { passive: true });
    addEventListener("resize", kick);
    wide.addEventListener("change", setup);
    still.addEventListener("change", setup);
    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      removeEventListener("scroll", kick);
      removeEventListener("resize", kick);
      wide.removeEventListener("change", setup);
      still.removeEventListener("change", setup);
    };
  }, []);

  return (
    <section ref={root} className="stage bento" aria-labelledby={headingId}>
      <div className="stage__pin">
        {PHOTO_ORBITS.map((o, i) =>
          photos[i] ? (
            <div key={i} className="stage__orb stage__photo" style={{ width: o.w, aspectRatio: o.ar }} {...orbitData(o, true)} aria-hidden="true">
              <Image src={photos[i]} alt="" fill sizes="240px" className="stage__img" />
            </div>
          ) : null,
        )}

        <ul className="stage__cards">
          <li className="stage__orb stage__card stage__card--weeks" {...orbitData(CARD_ORBITS.weeks)}>
            <div className="stage__art">
              <div className="bento-weeks" aria-hidden="true">
                <svg className="bento-weeks__ring" viewBox="0 0 120 120">
                  <circle className="bento-weeks__track" cx="60" cy="60" r="52" />
                  <circle className="bento-weeks__fill" cx="60" cy="60" r="52" pathLength="100" />
                </svg>
                <span className="bento-weeks__value">
                  <strong>{facts.startWeeks.value}</strong>
                  <span>{b.weeksUnit}</span>
                </span>
              </div>
            </div>
            <h3 className="stage__title">{b.weeks.title}</h3>
            <p className="stage__body">{b.weeks.body}</p>
          </li>

          <li className="stage__orb stage__card stage__card--office" {...orbitData(CARD_ORBITS.office)}>
            <div className="stage__art">
              <div className="bento-office" aria-hidden="true">
                <span className="bento-office__pin">
                  <Pin size={20} />
                </span>
                <span className="bento-office__toggle">
                  <span>{b.office.place}</span>
                  <span>{b.office.online}</span>
                  <i />
                </span>
              </div>
            </div>
            <h3 className="stage__title">{b.office.title}</h3>
            <p className="stage__body">{b.office.body}</p>
          </li>

          <li className="stage__orb stage__card stage__card--choose" {...orbitData(CARD_ORBITS.choose)}>
            <div className="stage__art">
              <div className="bento-choose" aria-hidden="true">
                {b.choose.roles.map((role, i) => (
                  <span key={role} className="bento-choose__person" style={{ "--n": i } as React.CSSProperties}>
                    <span className="bento-choose__avatar" />
                    <span className="bento-choose__role">{role}</span>
                    <span className="bento-choose__check">
                      <Check size={12} />
                    </span>
                  </span>
                ))}
              </div>
            </div>
            <h3 className="stage__title">{b.choose.title}</h3>
            <p className="stage__body">{b.choose.body}</p>
          </li>

          <li className="stage__orb stage__card stage__card--contact" {...orbitData(CARD_ORBITS.contact)}>
            <div className="stage__art">
              <div className="bento-lead" aria-hidden="true">
                <svg className="bento-lead__wires" viewBox="0 0 200 90" preserveAspectRatio="none">
                  <path d="M100 45 L30 15 M100 45 L30 75 M100 45 L170 15 M100 45 L170 75" />
                </svg>
                <span className="bento-lead__dot" style={{ left: "15%", top: "16%" }} />
                <span className="bento-lead__dot" style={{ left: "15%", top: "84%" }} />
                <span className="bento-lead__dot" style={{ left: "85%", top: "16%" }} />
                <span className="bento-lead__dot" style={{ left: "85%", top: "84%" }} />
                <span className="bento-lead__badge">NL</span>
              </div>
            </div>
            <h3 className="stage__title">{b.contact.title}</h3>
            <p className="stage__body">{b.contact.body}</p>
          </li>

          <li className="stage__orb stage__card stage__card--sprint" {...orbitData(CARD_ORBITS.sprint)}>
            <div className="stage__art">
              <div className="bento-sprint" aria-hidden="true">
                {b.sprint.columns.map((col, i) => (
                  <span key={col} className="bento-sprint__col">
                    <span className="bento-sprint__head">{col}</span>
                    {i === 0 && <span className="bento-sprint__card">{b.sprint.cards[1]}</span>}
                    {i === 2 && <span className="bento-sprint__card bento-sprint__card--done">{b.sprint.cards[2]}</span>}
                  </span>
                ))}
                <span className="bento-sprint__card bento-sprint__card--moving">{b.sprint.cards[0]}</span>
              </div>
            </div>
            <h3 className="stage__title">{b.sprint.title}</h3>
            <p className="stage__body">{b.sprint.body}</p>
          </li>

          <li className="stage__orb stage__card stage__card--scale" {...orbitData(CARD_ORBITS.scale)}>
            <div className="stage__art">
              <div className="bento-scale" aria-hidden="true">
                {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                  <i key={n} style={{ "--n": n } as React.CSSProperties} />
                ))}
              </div>
            </div>
            <h3 className="stage__title">{b.scale.title}</h3>
            <p className="stage__body">{b.scale.body}</p>
          </li>
        </ul>

        <div className="stage__copy">
          <h2 id={headingId} className="stage__a">
            {title}
          </h2>
          <div className="stage__b">
            <p className="stage__lead">{lead}</p>
            {cta && (
              <Link href={cta.href} className="btn btn--primary">
                {cta.label}
                <ArrowRight size={18} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
