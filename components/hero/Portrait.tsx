"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";

/** Pixel portrait that resolves on load, with a sharp lens that follows a mouse or pen over the hero. */
export function Portrait() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const ptRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pt = ptRef.current;
    const hero = wrapRef.current?.closest("section");
    if (!pt || !hero) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 761px) and (prefers-reduced-motion: no-preference)");
    let raf = 0;
    let px = 0, py = 0;
    const apply = () => {
      raf = 0;
      const r = pt.getBoundingClientRect();
      const x = px - r.left, y = py - r.top;
      const near = x > -40 && y > -40 && x < r.width + 40 && y < r.height + 40;
      pt.style.setProperty("--mx", `${x.toFixed(1)}px`);
      pt.style.setProperty("--my", `${y.toFixed(1)}px`);
      pt.style.setProperty("--lens", near ? "1" : "0");
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" || !fine.matches) return;
      px = e.clientX; py = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => { if (raf) cancelAnimationFrame(raf); raf = 0; pt.style.setProperty("--lens", "0"); };
    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="ptw" aria-hidden="true" ref={wrapRef}>
      <div className="pt" ref={ptRef}>
        <Image className="pt-c" src="/portrait/portrait-px-coarse.png" alt="" width={600} height={600} unoptimized loading="eager" />
        <Image className="pt-f" src="/portrait/portrait-px.png" alt="" width={600} height={600} unoptimized loading="eager" />
        <Image className="pt-s" src="/portrait/portrait.jpg" alt="" width={600} height={600} unoptimized fetchPriority="low" />
      </div>
      <span className="pt-tag page-in">
        <strong>Open to roles</strong>
        <span><i className="sq7" style={{ boxShadow: "inset 0 0 0 1px rgba(14,14,13,.2)" }} />Engineering and collaborations</span>
      </span>
    </div>
  );
}
