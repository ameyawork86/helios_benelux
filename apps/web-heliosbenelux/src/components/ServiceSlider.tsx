"use client";

import Link from "@/components/SiteLink";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Pause, Play, ServiceIcon } from "./Icons";
import { ServiceMock } from "./Mockups";
import { GlowCard } from "./ui/spotlight-card";

export type ServiceCard = {
  key: string;
  id: string;
  title: string;
  lead: string;
  points: string[];
  cta: string;
  href: string;
  mock: { title: string; rows: string[]; note: string };
};

export type SliderLabels = { carousel: string; prev: string; next: string; pause: string; play: string; slideOf: string };

/** Each service glows in one of the logo's colours (spotlight-card glowColor). */
const glowFor: Record<string, "blue" | "pink" | "yellow"> = {
  team: "blue",
  advice: "pink",
  ai: "yellow",
  modernisation: "blue",
};

const SWIPE_PX = 48;

/**
 * The four services as a slider: one card at a time, chosen with tabs, arrows, swipe or the arrow keys.
 * Follows the WAI-ARIA tabbed carousel pattern.
 *
 * Auto-rotation: every 7 s, driven by the CSS progress bar under the active tab (its animationend moves
 * to the next slide), so pausing the bar pauses the timer at exactly the same point. It pauses while
 * the pointer or keyboard focus is inside, while the slider is off screen, and stops for good once the
 * visitor navigates or presses pause. It never starts under prefers-reduced-motion. Inactive slides are
 * inert. Each slide links to its own service page.
 */
export function ServiceSlider({ items, extra, labels }: { items: ServiceCard[]; extra?: React.ReactNode; labels: SliderLabels }) {
  const uid = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false); // pointer or focus inside
  const [inView, setInView] = useState(false);
  const [ready, setReady] = useState(false); // hydrated: without JS all four cards stay stacked and usable
  const count = items.length;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);
  /** A visitor choice: move and stop rotating. */
  const choose = useCallback(
    (i: number) => {
      setPlaying(false);
      go(i);
    },
    [go],
  );

  // No rotation for reduced motion.
  useEffect(() => {
    setReady(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  // Pause while off screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onTabKey = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const map: Record<string, number> = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: count - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    const next = ((map[e.key] % count) + count) % count;
    choose(next);
    tabRefs.current[next]?.focus();
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") return;
    swipe.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const start = swipe.current;
    swipe.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(e.clientY - start.y)) choose(index + (dx < 0 ? 1 : -1));
  };

  const running = playing && inView && !held;

  return (
    <div
      ref={rootRef}
      className={`svc${ready ? " is-ready" : ""}${running ? " is-running" : ""}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={labels.carousel}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeld(false);
      }}
    >
      <div className="svc__tabs" role="tablist" aria-label={labels.carousel}>
        {items.map((s, i) => {
          const active = i === index;
          return (
            <button
              key={s.key}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${uid}-tab-${s.key}`}
              aria-selected={active}
              aria-controls={s.id}
              tabIndex={active ? 0 : -1}
              className={`svc__tab svc__tab--${glowFor[s.key] ?? "blue"}`}
              onClick={() => choose(i)}
              onKeyDown={onTabKey}
            >
              <span className="svc__tab-icon">
                <ServiceIcon name={s.key} size={18} />
              </span>
              <span className="svc__tab-label">{s.title}</span>
              <span className="svc__tab-bar" aria-hidden="true">
                {active && playing && <i key={index} className="svc__tab-progress" onAnimationEnd={() => go(index + 1)} />}
              </span>
            </button>
          );
        })}
      </div>

      <div className="svc__viewport" onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => (swipe.current = null)}>
        <div className="svc__track" style={{ "--index": index } as React.CSSProperties}>
          {items.map((s, i) => {
            const active = i === index;
            return (
              <GlowCard
                key={s.key}
                as="article"
                id={s.id}
                role="tabpanel"
                aria-roledescription="slide"
                aria-labelledby={`${uid}-tab-${s.key}`}
                className={`svc__slide${active ? " is-active" : ""}`}
                glowColor={glowFor[s.key] ?? "blue"}
                inert={ready && !active}
              >
                <div className="svc__copy">
                  <span className="svc__icon">
                    <ServiceIcon name={s.key} size={26} />
                  </span>
                  <h3 className="svc__title">{s.title}</h3>
                  <p className="svc__lead">{s.lead}</p>
                  <ul className="svc__points">
                    {s.points.map((p, n) => (
                      <li key={p} style={{ "--i": n } as React.CSSProperties}>
                        <Check size={18} />
                        {p}
                      </li>
                    ))}
                  </ul>
                  {s.key === "ai" && extra}
                  <Link href={s.href} className="btn btn--primary">
                    {s.cta}
                    <ArrowRight size={18} />
                  </Link>
                </div>
                <div className="svc__visual">
                  <ServiceMock kind={s.key} mock={s.mock} />
                </div>
              </GlowCard>
            );
          })}
        </div>
      </div>

      <div className="svc__controls">
        <p className="svc__count" aria-live={playing ? "off" : "polite"} aria-atomic="true">
          {labels.slideOf.replace("{n}", String(index + 1)).replace("{total}", String(count))}
        </p>
        <div className="svc__buttons">
          <button type="button" className="svc__btn" onClick={() => setPlaying((p) => !p)} aria-label={playing ? labels.pause : labels.play}>
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button type="button" className="svc__btn" onClick={() => choose(index - 1)} aria-label={labels.prev}>
            <ArrowLeft size={20} />
          </button>
          <button type="button" className="svc__btn svc__btn--next" onClick={() => choose(index + 1)} aria-label={labels.next}>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
