"use client";

import Image from "next/image";
import Link from "@/components/SiteLink";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { currentPublicPath, type Locale } from "@/lib/i18n";
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, Phone, ServiceIcon } from "./Icons";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";

type MenuLink = { key: string; title: string; body: string; href: string };
type Group = { id: "services" | "approach"; label: string; intro: string; overview: { href: string; label: string }; links: MenuLink[] };

export type HeaderData = {
  homeHref: string;
  homeLabel: string;
  contactHref: string;
  groups: Group[];
  links: { href: string; label: string; priority?: boolean }[];
  featured?: { label: string; title: string; industry: string; metric?: string; href: string; photo: string; cta: string };
  contact: { title: string; phone: { display: string; href: string }; email: { display: string; href: string } };
  t: { cta: string; menu: string; close: string; mainNav: string };
  lang: { label: string; ariaLabel: string; code: string };
};

/** A path is "in" a section when it is that page or one below it (/ons-werk covers /ons-werk/case). */
const within = (current: string | null, href: string) => {
  if (!current) return false;
  const base = href.split("#")[0];
  return current === base || current.startsWith(`${base}/`);
};

const OPEN_DELAY = 90;
const CLOSE_DELAY = 200;

/**
 * Site header.
 * - Transparent over the hero, frosted white once the page scrolls.
 * - Hides while scrolling down, returns on any scroll up (never while a menu is open).
 * - Mega menus open on hover intent (mouse) or click (touch, keyboard); Esc closes and returns focus.
 * - Below 1080px a full-height sheet replaces the bar, with accordion groups.
 */
export function SiteHeader({ locale, data }: { locale: Locale; data: HeaderData }) {
  const pathname = usePathname();
  // Same value on server (internal path) and client (public path), so aria-current hydrates cleanly.
  const current = currentPublicPath(pathname ?? "/");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState<Group["id"] | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<Group["id"] | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // When hover opened a menu, a click on the same trigger that follows must not close it again.
  const hoverOpenedAt = useRef(0);
  const headerRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef<Partial<Record<Group["id"], HTMLButtonElement | null>>>({});
  const burgerRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const uid = useId();

  const clearTimer = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };

  // Scroll state: solid after 8px, hide on the way down past 160px, show on the way up.
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 160);
        lastY = y;
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close everything on navigation.
  useEffect(() => {
    setOpen(null);
    setMobile(false);
    setMobileGroup(null);
  }, [pathname]);

  // Esc and outside click close the desktop menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      triggerRefs.current[open]?.focus();
      setOpen(null);
    };
    const onPointer = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  // Mobile sheet: lock scroll, focus the first link, Esc closes, Tab stays inside.
  useEffect(() => {
    if (!mobile) return;
    const root = document.documentElement;
    root.classList.add("is-locked");
    const sheet = sheetRef.current;
    sheet?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobile(false);
        burgerRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !sheet) return;
      // The burger (close) button lives in the header, so it joins the trap as its first stop.
      const inSheet = Array.from(sheet.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")).filter(
        (el) => el.offsetParent !== null && !el.closest("[inert]"),
      );
      const items = burgerRef.current ? [burgerRef.current, ...inSheet] : inSheet;
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      root.classList.remove("is-locked");
      document.removeEventListener("keydown", onKey);
    };
  }, [mobile]);

  // Leaving desktop width closes the sheet.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1081px)");
    const onChange = () => {
      if (mq.matches) setMobile(false);
      else setOpen(null);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => clearTimer, []);

  const hoverOpen = (id: Group["id"]) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimer();
    timer.current = setTimeout(
      () => {
        hoverOpenedAt.current = Date.now();
        setOpen(id);
      },
      open ? 0 : OPEN_DELAY,
    );
  };
  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimer();
    timer.current = setTimeout(() => setOpen(null), CLOSE_DELAY);
  };
  const keepOpen = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") clearTimer();
  };

  const state = [
    "site-header",
    scrolled || open || mobile ? "is-solid" : "is-top",
    hidden && !open && !mobile ? "is-hidden" : "",
    open ? "has-menu" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <header ref={headerRef} className={state} onPointerLeave={hoverClose} onPointerEnter={keepOpen}>
        <div className="container site-header__bar">
          <Link href={data.homeHref} className="site-header__brand" aria-label={data.homeLabel}>
            <Logo />
          </Link>

          <nav className="site-nav" aria-label={data.t.mainNav}>
            <ul className="site-nav__list">
              {data.groups.map((g) => (
                <li key={g.id} onPointerEnter={hoverOpen(g.id)}>
                  <button
                    ref={(el) => {
                      triggerRefs.current[g.id] = el;
                    }}
                    type="button"
                    className={`site-nav__trigger${[g.overview.href, ...g.links.map((l) => l.href)].some((h) => within(current, h)) ? " is-current" : ""}`}
                    aria-expanded={open === g.id}
                    aria-controls={`${uid}-${g.id}`}
                    onClick={() => {
                      clearTimer();
                      // Hover usually opens the menu a moment before the click lands: keep it open then,
                      // instead of toggling it shut. A later click (or Esc, or leaving) closes it.
                      const justHovered = Date.now() - hoverOpenedAt.current < 1200;
                      setOpen((cur) => (cur === g.id && !justHovered ? null : g.id));
                      hoverOpenedAt.current = 0;
                    }}
                  >
                    {g.label}
                    <ChevronDown size={16} className="site-nav__chevron" />
                  </button>
                </li>
              ))}
              {data.links.map((l) => (
                <li key={l.href} onPointerEnter={hoverClose}>
                  <Link href={l.href} prefetch={l.priority ? true : undefined} className="site-nav__link" aria-current={current === l.href ? "page" : within(current, l.href) ? "true" : undefined}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__actions">
            <LanguageSwitcher locale={locale} label={data.lang.label} ariaLabel={data.lang.ariaLabel} code={data.lang.code} />
            <Link href={data.contactHref} className="btn btn--primary btn--sm site-header__cta">
              {data.t.cta}
              <ArrowRight size={16} />
            </Link>
            <button
              ref={burgerRef}
              type="button"
              className={`burger${mobile ? " is-open" : ""}`}
              aria-expanded={mobile}
              aria-controls={`${uid}-sheet`}
              aria-label={mobile ? data.t.close : data.t.menu}
              onClick={() => setMobile((m) => !m)}
            >
              <span className="burger__lines" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Desktop mega panels */}
        {data.groups.map((g) => {
          const isOpen = open === g.id;
          return (
            <div
              key={g.id}
              id={`${uid}-${g.id}`}
              className={`mega${isOpen ? " is-open" : ""}`}
              onPointerEnter={keepOpen}
              aria-hidden={!isOpen}
              inert={!isOpen}
            >
              <div className="container mega__inner">
                <div className="mega__intro">
                  <p className="mega__title">{g.label}</p>
                  <p className="mega__lead">{g.intro}</p>
                  <Link href={g.overview.href} className="mega__all" onClick={() => setOpen(null)}>
                    {g.overview.label}
                    <ArrowRight size={16} />
                  </Link>
                </div>
                <ul className="mega__links">
                  {g.links.map((l, i) => (
                    <li key={l.key} style={{ "--i": i } as React.CSSProperties}>
                      <Link href={l.href} className="mega__link" onClick={() => setOpen(null)}>
                        <span className="mega__icon">
                          <ServiceIcon name={l.key} />
                        </span>
                        <span>
                          <span className="mega__link-title">
                            {l.title}
                            <ArrowRight size={16} className="mega__arrow" />
                          </span>
                          <span className="mega__link-body">{l.body}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                {g.id === "services" && data.featured ? (
                  <Link href={data.featured.href} className="mega__feature" onClick={() => setOpen(null)}>
                    <span className="mega__feature-art" aria-hidden="true">
                      <Image src={data.featured.photo} alt="" fill sizes="320px" className="mega__feature-img" />
                      {data.featured.metric && <span className="mega__feature-metric">{data.featured.metric}</span>}
                    </span>
                    <span className="mega__feature-label">
                      {data.featured.label}: {data.featured.industry}
                    </span>
                    <span className="mega__feature-title">{data.featured.title}</span>
                    <span className="mega__feature-cta">
                      {data.featured.cta}
                      <ArrowRight size={16} />
                    </span>
                  </Link>
                ) : (
                  <div className="mega__contact">
                    <p className="mega__title">{data.contact.title}</p>
                    <a href={data.contact.phone.href} className="mega__contact-row">
                      <Phone size={18} />
                      {data.contact.phone.display}
                    </a>
                    <a href={data.contact.email.href} className="mega__contact-row">
                      <Mail size={18} />
                      {data.contact.email.display}
                    </a>
                    <Link href={data.contactHref} className="btn btn--primary btn--sm" onClick={() => setOpen(null)}>
                      {data.t.cta}
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </header>

      <div className={`nav-scrim${open ? " is-visible" : ""}`} aria-hidden="true" onClick={() => setOpen(null)} />

      {/* Mobile sheet */}
      <div
        ref={sheetRef}
        id={`${uid}-sheet`}
        className={`sheet${mobile ? " is-open" : ""}`}
        aria-hidden={!mobile}
        inert={!mobile}
      >
        <nav aria-label={data.t.mainNav} className="sheet__nav">
          <ul className="sheet__list">
            {data.groups.map((g, gi) => {
              const expanded = mobileGroup === g.id;
              return (
                <li key={g.id} className="sheet__item" style={{ "--i": gi } as React.CSSProperties}>
                  <button
                    type="button"
                    className="sheet__trigger"
                    aria-expanded={expanded}
                    aria-controls={`${uid}-m-${g.id}`}
                    onClick={() => setMobileGroup((cur) => (cur === g.id ? null : g.id))}
                  >
                    {g.label}
                    <ChevronDown size={22} className="sheet__chevron" />
                  </button>
                  <div id={`${uid}-m-${g.id}`} className={`sheet__panel${expanded ? " is-open" : ""}`} inert={!expanded}>
                    <ul>
                      <li>
                        <Link href={g.overview.href} className="sheet__sublink sheet__sublink--all" onClick={() => setMobile(false)}>
                          {g.overview.label}
                          <ArrowRight size={18} />
                        </Link>
                      </li>
                      {g.links.map((l) => (
                        <li key={l.key}>
                          <Link href={l.href} className="sheet__sublink" onClick={() => setMobile(false)}>
                            <span className="mega__icon">
                              <ServiceIcon name={l.key} size={20} />
                            </span>
                            {l.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
            {data.links.map((l, i) => (
              <li key={l.href} className="sheet__item" style={{ "--i": i + data.groups.length } as React.CSSProperties}>
                <Link href={l.href} className="sheet__link" onClick={() => setMobile(false)}>
                  {l.label}
                  <ArrowUpRight size={20} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="sheet__foot">
          <Link href={data.contactHref} className="btn btn--primary btn--block" onClick={() => setMobile(false)}>
            {data.t.cta}
            <ArrowRight size={18} />
          </Link>
          <div className="sheet__contact">
            <a href={data.contact.phone.href}>
              <Phone size={18} />
              {data.contact.phone.display}
            </a>
            <a href={data.contact.email.href}>
              <Mail size={18} />
              {data.contact.email.display}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
