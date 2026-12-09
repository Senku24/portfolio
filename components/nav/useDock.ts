"use client";
import { useEffect, type RefObject } from "react";

type El = RefObject<HTMLElement | null>;

/**
 * Measures how far each nav block must travel so the three blocks meet in the middle
 * with 4px seams, and writes --dl / --dk / --de on the nav. offsetLeft ignores `translate`,
 * so measuring while docked is safe.
 */
export function useDock(nav: El, logo: El, links: El, cta: El) {
  useEffect(() => {
    const row = nav.current;
    if (!row) return;
    const measure = () => {
      const l = logo.current, k = links.current, c = cta.current;
      if (!l || !k || !c || k.offsetWidth === 0) {
        row.style.setProperty("--dl", "0px");
        row.style.setProperty("--dk", "0px");
        row.style.setProperty("--de", "0px");
        return;
      }
      const total = 52 + 4 + k.offsetWidth + 4 + c.offsetWidth;
      const start = (row.clientWidth - total) / 2;
      row.style.setProperty("--dl", `${Math.round(start - l.offsetLeft)}px`);
      row.style.setProperty("--dk", `${Math.round(start + 56 - k.offsetLeft)}px`);
      row.style.setProperty("--de", `${Math.round(start + 56 + k.offsetWidth + 4 - c.offsetLeft)}px`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(row);
    if (links.current) ro.observe(links.current);
    let alive = true;
    document.fonts?.ready.then(() => alive && measure());
    return () => { alive = false; ro.disconnect(); };
  }, [nav, logo, links, cta]);
}
