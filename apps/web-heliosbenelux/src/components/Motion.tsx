"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Page-wide motion behaviours, wired by data attributes so server components stay server components.
 *
 *   data-reveal            one-shot entrance when the element scrolls into view (lists: data-reveal="stagger")
 *   data-count             counts the leading number up once, keeping the suffix ("17+", "3 weken")
 *   data-parallax="0.15"   vertical drift relative to the viewport centre (footer horizon layers)
 *
 * The pointer spotlight on cards lives in ui/glow-pointer.tsx (<GlowCard />).
 *
 * Content is visible by default; each reveal is enhanced only after its observer is attached.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: (() => void)[] = [];

    // Reveal
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)"));
    if (reduced || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-in"));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        },
        { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
      );
      revealEls.forEach((el) => { io.observe(el); el.classList.add("reveal-ready"); });
      cleanups.push(() => { io.disconnect(); revealEls.forEach((el) => el.classList.remove("reveal-ready")); });
    }

    // Count-up
    const countEls = Array.from(document.querySelectorAll<HTMLElement>("[data-count]:not([data-counted])"));
    if (!reduced && "IntersectionObserver" in window) {
      const run = (el: HTMLElement) => {
        el.setAttribute("data-counted", "");
        const text = el.textContent ?? "";
        const match = text.match(/^(\D*)(\d+(?:[.,]\d+)?)(.*)$/);
        if (!match) return;
        const [, prefix, num, suffix] = match;
        const target = Number(num.replace(",", "."));
        const decimals = num.includes(".") || num.includes(",") ? 1 : 0;
        const start = performance.now();
        const duration = 1100;
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 4);
          el.textContent = `${prefix}${(target * eased).toFixed(decimals)}${suffix}`;
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = text;
        };
        requestAnimationFrame(tick);
      };
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            run(entry.target as HTMLElement);
            io.unobserve(entry.target);
          }
        },
        { threshold: 0.6 },
      );
      countEls.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    // Parallax
    const layers = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    if (!reduced && layers.length) {
      let frame = 0;
      const update = () => {
        frame = 0;
        const vh = window.innerHeight;
        for (const el of layers) {
          const host = el.parentElement ?? el;
          const r = host.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) continue;
          const speed = Number(el.dataset.parallax) || 0;
          // 0 when the host's top meets the viewport bottom, 1 when its bottom meets the viewport bottom.
          const progress = Math.min(1, Math.max(0, (vh - r.top) / (r.height || 1)));
          el.style.transform = `translate3d(0, ${((1 - progress) * speed * 100).toFixed(2)}px, 0)`;
        }
      };
      const onScroll = () => {
        if (!frame) frame = requestAnimationFrame(update);
      };
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      cleanups.push(() => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        if (frame) cancelAnimationFrame(frame);
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);

  return null;
}
