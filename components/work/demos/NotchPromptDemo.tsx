"use client";
import { useEffect, useRef, useState } from "react";
import { notchPromptScript } from "@/content/demos";
import { cx } from "@/lib/cx";
import { prefersReducedMotion } from "@/lib/useReducedMotion";
import { RollingDigits } from "@/components/ui/RollingDigits";

const lines = [...notchPromptScript, ...notchPromptScript];

export function NotchPromptDemo() {
  const [wpm, setWpm] = useState(120);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const scriptRef = useRef<HTMLSpanElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const live = useRef({ wpm: 120, paused: false, hover: false });

  useEffect(() => { live.current = { wpm, paused, hover }; }, [wpm, paused, hover]);

  useEffect(() => {
    const el = scriptRef.current, root = rootRef.current;
    if (!el || !root) return;
    const reduce = prefersReducedMotion();
    let y = 0, last = 0, raf = 0, visible = false;
    const tick = (t: number) => {
      const dt = last ? Math.min(64, t - last) : 0;
      last = t;
      const { wpm, paused, hover } = live.current;
      const speed = paused || reduce ? 0 : (wpm / 60) * 5.2 * (hover ? 0.5 : 1);
      if (speed) {
        y += (speed * dt) / 1000;
        const half = el.scrollHeight / 2;
        if (half > 0 && y >= half) y -= half;
        el.style.transform = `translate3d(0, ${(-y).toFixed(2)}px, 0)`;
      }
      raf = visible ? requestAnimationFrame(tick) : 0;
    };
    // Only run the loop while the teleprompter is on screen.
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) { last = 0; raf = requestAnimationFrame(tick); }
    });
    io.observe(root);
    return () => { io.disconnect(); if (raf) cancelAnimationFrame(raf); };
  }, []);

  const status = paused ? "Paused" : hover ? "Half speed" : "Scrolling";
  const change = (d: number) => setWpm((w) => Math.min(240, Math.max(60, w + d)));

  return (
    <div className="np" ref={rootRef}>
      <div className="np-screen">
        <div className="np-notch" aria-hidden="true" />
        <button
          type="button"
          className={cx("np-overlay", hover && "slow")}
          aria-pressed={paused}
          aria-label="Teleprompter, click to pause or resume"
          onClick={() => setPaused((p) => !p)}
          onPointerEnter={(e) => e.pointerType !== "touch" && setHover(true)}
          onPointerLeave={() => setHover(false)}
        >
          <span className="np-script" ref={scriptRef} aria-hidden="true">
            {lines.map((l, i) => <span key={i}>{l}</span>)}
          </span>
        </button>
        <div className="np-controls">
          <button type="button" className="np-btn" aria-label="Slower" onClick={() => change(-10)}>−</button>
          <span className="np-wpm"><RollingDigits value={String(wpm)} /> wpm</span>
          <button type="button" className="np-btn" aria-label="Faster" onClick={() => change(10)}>+</button>
          <span className="np-status" aria-live="polite">{status}</span>
        </div>
      </div>
      <span className="np-note">Hover to slow to half speed. Click the text to pause. Runs on-device with no network or capture permissions.</span>
    </div>
  );
}
