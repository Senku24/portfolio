"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { cx } from "@/lib/cx";
import { useRafScroll } from "@/lib/useRafScroll";
import { SplitButton } from "@/components/ui/SplitButton";
import { LogoSquare } from "@/components/ui/Logo";
import { useDock } from "./useDock";
import { MobileMenu } from "./MobileMenu";

const SPY = site.nav.map((l) => l.id);

export function Nav() {
  const navRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  const [docked, setDocked] = useState(false);
  const [section, setSection] = useState("");
  const [onContact, setOnContact] = useState(false);
  const [hover, setHover] = useState(-1);
  const [menuOpen, setMenuOpen] = useState(false);
  const last = useRef({ docked: false, section: "", onContact: false, progress: -1 });
  const els = useRef<{ spy: (HTMLElement | null)[]; contact: HTMLElement | null }>({ spy: [], contact: null });

  useEffect(() => {
    els.current = { spy: SPY.map((id) => document.getElementById(id)), contact: document.getElementById("contact") };
  }, []);

  // The CTA block is a wrapper so we can measure the anchor inside without forwarding refs.
  const ctaAnchor = useRef<HTMLElement>(null);
  useEffect(() => { ctaAnchor.current = ctaRef.current?.querySelector("a") ?? null; }, []);
  useDock(navRef, logoRef, linksRef, ctaAnchor);

  useRafScroll((vh, y) => {
    const l = last.current;
    const d = y > 60;
    if (d !== l.docked) { l.docked = d; setDocked(d); }

    let s = "";
    for (let i = 0; i < els.current.spy.length; i++) {
      const el = els.current.spy[i];
      if (el && el.getBoundingClientRect().top < vh * 0.4) s = SPY[i];
    }
    if (s !== l.section) { l.section = s; setSection(s); }

    const c = els.current.contact;
    let oc = false;
    if (c) { const r = c.getBoundingClientRect(); oc = r.top < 140 && r.bottom > 140; }
    if (oc !== l.onContact) { l.onContact = oc; setOnContact(oc); }

    const max = Math.max(1, document.documentElement.scrollHeight - vh);
    const p = Math.min(1, Math.max(0, y / max));
    if (Math.abs(p - l.progress) > 0.001) { l.progress = p; navRef.current?.style.setProperty("--progress", p.toFixed(4)); }
  });

  const movePill = (el: HTMLElement, i: number) => {
    const pill = pillRef.current;
    if (pill) {
      pill.style.transform = `translateX(${el.offsetLeft}px)`;
      pill.style.width = `${el.offsetWidth}px`;
      pill.style.opacity = "1";
    }
    setHover(i);
  };
  const hidePill = () => {
    if (pillRef.current) pillRef.current.style.opacity = "0";
    setHover(-1);
  };

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <header className={cx("site-header", docked && "docked", onContact && "oncontact", menuOpen && "menuopen")}>
      <div className="melt" aria-hidden="true" />
      <nav aria-label="Main" className="navrow" ref={navRef}>
        <div className="side">
          <a href="#top" className="blk b1" ref={logoRef}>
            <LogoSquare />
            <span className="wm">Nixon Paul<span className="sr-only-text">, home</span></span>
          </a>
        </div>
        <div
          className="blk b2"
          ref={linksRef}
          onPointerLeave={hidePill}
          onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) hidePill(); }}
        >
          <span className="nav-pill" ref={pillRef} aria-hidden="true" />
          {site.nav.map((l, i) => (
            <a
              key={l.id}
              href={l.href}
              className={cx("nav-link", hover === i && "hot")}
              aria-current={section === l.id ? "true" : undefined}
              onPointerEnter={(e) => e.pointerType !== "touch" && movePill(e.currentTarget, i)}
              onFocus={(e) => movePill(e.currentTarget, i)}
            >
              {section === l.id && <span className="nav-dot" aria-hidden="true" />}
              {l.label}
            </a>
          ))}
          <span className="prog" aria-hidden="true" />
        </div>
        <div className="side end">
          <button
            type="button"
            ref={burgerRef}
            className="blk burger"
            aria-label="Menu"
            aria-controls="menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span aria-hidden="true"><i /><i /></span>
          </button>
          <div ref={ctaRef} style={{ display: "contents" }}>
            <SplitButton href="#contact" variant="none" className="navcta">Get in touch</SplitButton>
          </div>
        </div>
      </nav>
      <MobileMenu open={menuOpen} onClose={closeMenu} section={section} buttonRef={burgerRef} />
    </header>
  );
}
