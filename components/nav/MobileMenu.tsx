"use client";
import { useEffect, useRef, type RefObject } from "react";
import { site } from "@/content/site";
import { SplitButton } from "@/components/ui/SplitButton";

type Props = { open: boolean; onClose: () => void; section: string; buttonRef: RefObject<HTMLButtonElement | null> };

export function MobileMenu({ open, onClose, section, buttonRef }: Props) {
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const btn = buttonRef.current;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    const focusables = () => [
      ...(btn ? [btn] : []),
      ...Array.from(sheetRef.current?.querySelectorAll<HTMLElement>("a[href], button") ?? []),
    ];
    // Move focus into the sheet.
    focusables()[1]?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); onClose(); return; }
      if (e.key !== "Tab") return;
      const els = focusables();
      if (!els.length) return;
      const first = els[0], last = els[els.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey && (active === first || !els.includes(active!))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (active === last || !els.includes(active!))) { e.preventDefault(); first.focus(); }
    };
    const mq = window.matchMedia("(min-width: 761px)");
    const onMq = () => mq.matches && onClose();
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      root.style.overflow = prevOverflow;
      btn?.focus({ preventScroll: true });
    };
  }, [open, onClose, buttonRef]);

  if (!open) return null;
  return (
    <>
      <div className="scrim" aria-hidden="true" onClick={onClose} />
      <div className="sheet" id="menu" ref={sheetRef} role="dialog" aria-modal="true" aria-label="Menu">
        <nav aria-label="Mobile">
          {site.nav.map((l) => (
            <a key={l.id} href={l.href} className="sheet-link" onClick={onClose} aria-current={section === l.id ? "true" : undefined}>
              {l.label}
              {section === l.id && <span className="dot8" aria-hidden="true" />}
            </a>
          ))}
        </nav>
        <SplitButton href="#contact" variant="lime" className="btn-block" onClick={onClose}>Get in touch</SplitButton>
      </div>
    </>
  );
}
