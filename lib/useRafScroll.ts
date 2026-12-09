"use client";
import { useEffect, useRef } from "react";

type Fn = (vh: number, y: number) => void;
const subs = new Set<Fn>();
let ticking = false;

const run = () => {
  ticking = false;
  const vh = window.innerHeight;
  const y = window.scrollY;
  subs.forEach((f) => f(vh, y));
};
const onScroll = () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(run);
  }
};

/** One passive scroll/resize listener for the whole page, batched with rAF. */
export function useRafScroll(fn: Fn) {
  const ref = useRef(fn);
  useEffect(() => {
    ref.current = fn;
  });
  useEffect(() => {
    const f: Fn = (vh, y) => ref.current(vh, y);
    if (subs.size === 0) {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    }
    subs.add(f);
    onScroll();
    return () => {
      subs.delete(f);
      if (subs.size === 0) {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      }
    };
  }, []);
}

export const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);
