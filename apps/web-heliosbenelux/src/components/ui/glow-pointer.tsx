"use client";

import { useEffect } from "react";

/** The logo's three hand colours, left to right across the viewport. */
const stops: [number, number, number][] = [
  [243, 62, 110], // coral  #F33E6E
  [253, 180, 64], // amber  #FDB440
  [94, 131, 197], // blue   #5E83C5
];

function colorAt(t: number) {
  const x = Math.min(1, Math.max(0, t)) * (stops.length - 1);
  const i = Math.min(stops.length - 2, Math.floor(x));
  const f = x - i;
  const [a, b] = [stops[i], stops[i + 1]];
  return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * f)).join(" ")})`;
}

/**
 * Drives every <GlowCard /> on the page from one pointer listener. Only cards near the viewport are
 * measured (IntersectionObserver), at most once per frame; scrolling re-measures so the light stays
 * under a still pointer. Does nothing on touch-only devices.
 */
export function GlowPointer() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const root = document.documentElement;
    const visible = new Set<HTMLElement>();
    let x = -9999;
    let y = -9999;
    let frame = 0;

    const update = () => {
      frame = 0;
      root.style.setProperty("--glow-color", colorAt(x / window.innerWidth));
      for (const el of visible) {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${(x - r.left).toFixed(1)}px`);
        el.style.setProperty("--my", `${(y - r.top).toFixed(1)}px`);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement;
          if (e.isIntersecting) visible.add(el);
          else {
            visible.delete(el);
            el.style.removeProperty("--mx");
            el.style.removeProperty("--my");
          }
        }
        schedule();
      },
      { rootMargin: "240px" },
    );
    const observeTree = (node: Node) => {
      if (!(node instanceof Element)) return;
      if (node.matches("[data-glow]")) io.observe(node);
      node.querySelectorAll<HTMLElement>("[data-glow]").forEach((el) => io.observe(el));
    };
    observeTree(document.body);

    // Cards appear after first paint too: route changes, filters, menus.
    const mo = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach(observeTree);
        record.removedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          const cards = [...(node.matches("[data-glow]") ? [node] : []), ...node.querySelectorAll("[data-glow]")];
          for (const card of cards) {
            io.unobserve(card);
            visible.delete(card as HTMLElement);
          }
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      schedule();
    };
    const onLeave = (e: MouseEvent) => {
      if (e.relatedTarget) return;
      x = -9999;
      y = -9999;
      schedule();
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseout", onLeave);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      if (frame) cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseout", onLeave);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  return null;
}
