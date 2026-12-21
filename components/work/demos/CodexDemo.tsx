"use client";
import { useState, type MouseEvent } from "react";
import { cqEdges, cqLayers, cqNodes, cqQuestions } from "@/content/demos";
import { cx } from "@/lib/cx";

const W = 116, H = 28, G = 18;
const GW = 4 * W + 3 * G, GH = 144;
const pct = (n: number) => `${((n / GW) * 100).toFixed(3)}%`;
const byId = Object.fromEntries(cqNodes.map((n) => [n.id, n]));
const layerColor = Object.fromEntries(cqLayers.map((l) => [l.name, l.color]));
const importsOf = (id: string) => cqEdges.filter((e) => e[0] === id).map((e) => e[1]);
const importersOf = (id: string) => cqEdges.filter((e) => e[1] === id).map((e) => e[0]);
const files = (n: number) => `${n} ${n === 1 ? "file" : "files"}`;

const edgePaths = cqEdges.map(([a, b]) => {
  const A = byId[a], B = byId[b];
  const x1 = A.col * (W + G) + W, y1 = A.y + H / 2;
  const x2 = B.col * (W + G) - 3, y2 = B.y + H / 2;
  const mx = (x1 + x2) / 2;
  return { a, b, d: `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}` };
});

/** Sample repo: hover or focus a file to trace its imports, or ask a question and see which files it cites. */
export function CodexDemo() {
  const [focus, setFocus] = useState<string | null>(null);
  const [q, setQ] = useState(-1);
  const cur = q >= 0 ? cqQuestions[q] : null;

  const mode = focus ? "focus" : cur ? "ask" : "none";
  const active: Set<string> | null = focus
    ? new Set([focus, ...importsOf(focus), ...importersOf(focus)])
    : cur ? new Set<string>(cur.cites) : null;

  let caption = "Hover or focus a file to trace its imports. Sample graph.";
  if (focus) caption = `${byId[focus].name} imports ${files(importsOf(focus).length)} and is imported by ${files(importersOf(focus).length)}.`;
  else if (cur) caption = `This answer cites ${files(cur.cites.length)}, highlighted above.`;

  const clearOnBackground = (e: MouseEvent<HTMLDivElement>) => {
    if (!(e.target as HTMLElement).closest("button")) setFocus(null);
  };

  return (
    <div className="demo wide cq">
      <div className="cq-head">
        <svg width="22" height="22" viewBox="0 0 64 64" aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#59C837" />
          <path d="M43 21.5A16 16 0 1 0 43 42.5" fill="none" stroke="#0C1C08" strokeWidth="6" strokeLinecap="round" />
          <circle cx="43" cy="21.5" r="5" fill="#0C1C08" /><circle cx="43" cy="42.5" r="5" fill="#0C1C08" /><circle cx="31" cy="32" r="4.5" fill="#0C1C08" />
        </svg>
        <span className="cq-brand">Codex<b>IQ</b></span>
        <span className="cq-url">codexiq.paulnixon.in</span>
      </div>
      <div className="cq-body">
        <div className="cq-legend" aria-label="Layers">
          {cqLayers.map((l) => <span key={l.name}><i style={{ background: l.color }} aria-hidden="true" />{l.name}</span>)}
          <span className="cq-tag">Sample repo</span>
        </div>
        <div className="cq-box">
          <div className="cq-scroll">
            <div className="cq-graph" onClick={clearOnBackground}>
              <svg width="100%" height="100%" viewBox={`0 0 ${GW} ${GH}`} preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <marker id="cq-ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#4B5143" /></marker>
                  <marker id="cq-ag" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#59C837" /></marker>
                </defs>
                {edgePaths.map((e) => {
                  let hot = false;
                  if (mode === "focus") hot = e.a === focus || e.b === focus;
                  if (mode === "ask" && active) hot = active.has(e.a) && active.has(e.b);
                  const dim = !!active && !hot;
                  return <path key={e.a + e.b} d={e.d} className={cx("cq-edge", hot && "hot", dim && "dim")} markerEnd={hot ? "url(#cq-ag)" : "url(#cq-ah)"} />;
                })}
              </svg>
              {cqNodes.map((n) => {
                const on = !active || active.has(n.id);
                return (
                  <button
                    key={n.id}
                    type="button"
                    className={cx("cq-node", active && (on ? "on" : "dim"), focus === n.id && "hot", mode === "ask" && on && "cited")}
                    style={{ left: pct(n.col * (W + G)), top: n.y, width: pct(W), "--lc": layerColor[n.layer] } as React.CSSProperties}
                    aria-label={`${n.name}, ${n.layer}`}
                    onMouseEnter={() => setFocus(n.id)}
                    onMouseLeave={() => setFocus(null)}
                    onFocus={() => setFocus(n.id)}
                    onBlur={() => setFocus(null)}
                    onClick={() => setFocus(n.id)}
                  >
                    {n.name}
                  </button>
                );
              })}
            </div>
          </div>
          <p className="cq-cap">{caption}</p>
        </div>
        <div className="cq-chips" role="group" aria-label="Questions about the sample repo">
          {cqQuestions.map((c, i) => (
            <button key={c.q} type="button" className="cq-chip" aria-pressed={q === i} onClick={() => { setFocus(null); setQ(i); }}>
              {c.q}
            </button>
          ))}
        </div>
        <div className="cq-answer" role="region" aria-label="Answer" aria-live="polite" tabIndex={0}>
          {!cur && <p className="cq-hint">Pick a question. Answers come only from the indexed code, and each one cites the file and lines it used.</p>}
          {cur && (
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
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
