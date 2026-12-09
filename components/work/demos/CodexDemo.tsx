"use client";
import { useEffect, useRef, useState } from "react";
import { codex } from "@/content/demos";
import { DemoPanel } from "./DemoPanel";

export function CodexDemo() {
  const [q, setQ] = useState(-1);
  const [phase, setPhase] = useState<"idle" | "thinking" | "answer">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const ask = (i: number) => {
    if (timer.current) clearTimeout(timer.current);
    setQ(i);
    setPhase("thinking");
    timer.current = setTimeout(() => setPhase("answer"), 750);
  };
  const cur = q >= 0 ? codex[q] : null;

  return (
    <DemoPanel label="codexiq / sample-repo" note="Sample data" wide>
      <div className="chips" role="group" aria-label="Questions">
        {codex.map((c, i) => (
          <button key={c.q} type="button" className="dbtn chip" style={{ fontWeight: 560 }} aria-pressed={q === i} onClick={() => ask(i)}>
            {c.q}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-busy={phase === "thinking"}>
        {phase === "idle" && <p className="note" style={{ margin: 0, fontSize: 14, lineHeight: 1.5 }}>Pick a question. It answers from the indexed code and cites the exact lines.</p>}
        {phase === "thinking" && <p className="note" style={{ margin: 0, fontSize: 14 }}>Searching 214 files…</p>}
        {phase === "answer" && cur && (
          <div className="answer fade-in" key={q}>
            <p>{cur.a}</p>
            <div className="code" role="figure" aria-label={`Cited source ${cur.file}, ${cur.lines}`}>
              <div className="code-head"><span>{cur.file}</span><span>{cur.lines}</span></div>
              <div className="code-body">
                {cur.code.map(([n, t]) => (
                  <div key={n} className={n === cur.highlight ? "code-line hl" : "code-line"}>
                    <span className="ln">{n}</span><span className="lt">{t}</span>
                  </div>
                ))}
              </div>
            </div>
            <span className="note">2 sources cited, answered from the index</span>
          </div>
        )}
      </div>
    </DemoPanel>
  );
}
