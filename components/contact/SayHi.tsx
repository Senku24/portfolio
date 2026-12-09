"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { cx } from "@/lib/cx";
import { clamp01, useRafScroll } from "@/lib/useRafScroll";
import { prefersReducedMotion } from "@/lib/useReducedMotion";
import { SplitButton } from "@/components/ui/SplitButton";
import { Notch } from "@/components/ui/Notch";
import { Grain } from "@/components/ui/Grain";

export function SayHi() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [landed, setLanded] = useState(false);
  const [hop, setHop] = useState(false);
  const [copied, setCopied] = useState(false);
  const [announce, setAnnounce] = useState("");
  const st = useRef({ armed: false, landed: false, sp: -1, reduce: false });
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const el = cardRef.current;
    st.current.reduce = prefersReducedMotion();
    if (!el || st.current.reduce) return;
    const vh = window.innerHeight;
    if (vh < 1600 && el.getBoundingClientRect().top > vh * 0.6) {
      st.current.armed = true;
      setArmed(true);
    }
    return () => { if (copyTimer.current) clearTimeout(copyTimer.current); };
  }, []);

  useRafScroll((vh) => {
    const el = cardRef.current;
    if (!el || st.current.reduce) return;
    const r = el.getBoundingClientRect();
    if (r.top > vh + 200 && st.current.sp === 0) return; // far below, nothing to do
    const sp = vh >= 1600 ? 1 : clamp01((vh - r.top) / Math.max(1, Math.min(r.height, vh) * 0.7));
    if (Math.abs(sp - st.current.sp) > 0.0005) {
      st.current.sp = sp;
      el.style.setProperty("--sp", sp.toFixed(4));
    }
    const s = st.current;
    if (s.armed && !s.landed && sp >= 0.98) { s.landed = true; setLanded(true); }
    else if (s.landed && sp <= 0.02) { s.landed = false; setLanded(false); }
  });

  const copy = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("no clipboard");
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setAnnounce("Email copied");
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => { setCopied(false); setAnnounce(""); }, 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section id="contact" className={cx("say-section", armed && "armed", landed && "landed")} aria-labelledby="contact-title">
      <div className={cx("say", hop && "hop")} ref={cardRef}>
        <div className="sayf" aria-hidden="true" />
        <Grain />
        <h2 className="say-h2" id="contact-title">
          Say Hi
          <span className="bang" aria-hidden="true"><span className="bar" /><span className="stop-hop"><span className="stop" /></span></span>
          <span className="sr-only-text">!</span>
        </h2>
        <p className="say-copy">
          I&apos;m open to engineering roles and collaborations that need someone who can take an idea across the stack. <strong>Email is the fastest way to reach me.</strong>
        </p>
        <div className="say-links">
          <a href={site.linkedin} className="ul" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={site.github} className="ul" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={site.x} className="ul" target="_blank" rel="noopener noreferrer">X</a>
        </div>
        <Notch>
          <a className="say-email" href={`mailto:${site.email}`} style={{ textDecoration: "none" }}>{site.email}</a>
          <SplitButton
            variant="ink"
            onClick={copy}
            onPointerEnter={() => setHop(true)}
            onPointerLeave={() => setHop(false)}
            ariaLabel={copied ? "Email copied" : `Copy email address ${site.email}`}
          >
            {copied ? "Copied" : "Copy email"}
          </SplitButton>
        </Notch>
        <span className="sr-only-text" role="status" aria-live="polite">{announce}</span>
      </div>
    </section>
  );
}
