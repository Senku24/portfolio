"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { clamp01, useRafScroll } from "@/lib/useRafScroll";
import { prefersReducedMotion } from "@/lib/useReducedMotion";

const stickyTop = (i: number) => 84 + i * 14;

/** Cards sink back as the next one slides over them, and fade up as they enter. */
export function ProjectStack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const plates = useRef<HTMLElement[]>([]);
  const active = useRef(true);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    plates.current = Array.from(root.querySelectorAll<HTMLElement>("[data-plate]"));
    // Below 961px the cards stack as a single column and stop pinning (see .plate in components.css).
    const phone = window.matchMedia("(max-width: 960px)");
    active.current = !prefersReducedMotion();
    if (!active.current) return;
    const vh = window.innerHeight;
    if (vh < 1600) {
      plates.current.forEach((el) => {
        if (el.getBoundingClientRect().top > vh * 0.85) el.style.setProperty("--in", "0");
      });
    }
    plates.current.forEach((el) => el.classList.toggle("live", !phone.matches));
  }, []);

  useRafScroll((vh) => {
    if (!active.current) return;
    const list = plates.current;
    const phone = vh < 1600 && window.innerWidth <= 960;
    for (let i = 0; i < list.length; i++) {
      const el = list[i];
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.85) el.style.setProperty("--in", "1");
      let p = 0;
      if (!phone && vh < 1600 && i < list.length - 1) {
        // Only cards that are stuck (near the top) can be covered; skip work for the rest.
        if (r.top <= stickyTop(i) + 1) {
          const next = list[i + 1].getBoundingClientRect().top;
          p = clamp01((vh - next) / Math.max(1, vh - (stickyTop(i) + 14)));
        }
      }
      const v = p.toFixed(3);
      if (el.dataset.sb !== v) { el.dataset.sb = v; el.style.setProperty("--sb", v); }
    }
  });

  return <div className="stack" ref={ref}>{children}</div>;
}
