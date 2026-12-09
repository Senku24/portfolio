"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { daClues, daSuspects, type DaClueId } from "@/content/demos";
import { prefersReducedMotion } from "@/lib/useReducedMotion";
import { cx } from "@/lib/cx";

type Line = { id: number; k: "intro" | "you" | "them" | "sys"; t: string; ev?: boolean };

// Same reveal rate as the game: about 30 characters every 16ms.
const STEP = 30, TICK = 16, THINK_MS = 650;

export function DeadAirDemo() {
  const [sel, setSel] = useState(1);
  const [logs, setLogs] = useState<Line[][]>(() => daSuspects.map((s, i) => [{ id: -1 - i, k: "intro", t: s.intro }]));
  const [asked, setAsked] = useState<string[]>([]);
  const [found, setFound] = useState<DaClueId[]>(["broadcast"]);
  const [fresh, setFresh] = useState<DaClueId | null>(null);
  const [thinking, setThinking] = useState<number | null>(null);
  const [typing, setTyping] = useState<{ id: number; n: number } | null>(null);
  const nextId = useRef(1);
  const timers = useRef<number[]>([]);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => timers.current.forEach((t) => clearTimeout(t)), []);

  // Keep the newest line in view inside the transcript only (never scrolls the page).
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [logs, typing, thinking, sel]);

  const s = daSuspects[sel];
  const busy = thinking !== null || typing !== null;
  const turns = logs[sel].filter((l) => l.k === "you").length;

  const push = (who: number, line: Omit<Line, "id">) => {
    const id = nextId.current++;
    setLogs((cur) => cur.map((log, i) => (i === who ? [...log, { ...line, id }] : log)));
    return id;
  };

  const ask = (key: string, q: string, a: string, unlock: DaClueId | undefined, presented: boolean) => {
    if (busy || asked.includes(key)) return;
    const who = sel;
    const reduce = prefersReducedMotion();
    setAsked((cur) => [...cur, key]);
    push(who, { k: "you", t: q, ev: presented });
    setThinking(who);

    const finish = () => {
      setTyping(null);
      if (unlock && !found.includes(unlock)) {
        setFound((cur) => [...cur, unlock]);
        setFresh(unlock);
        push(who, { k: "sys", t: `Evidence found · ${daClues[unlock].title}` });
      } else if (presented && !unlock) {
        push(who, { k: "sys", t: `Nothing unlocked · ${daSuspects[who].short} holds no fact that connects to it` });
      }
    };

    timers.current.push(window.setTimeout(() => {
      setThinking(null);
      const id = push(who, { k: "them", t: a });
      if (reduce) return finish();
      setTyping({ id, n: 0 });
      const tick = (n: number) => {
        if (n >= a.length) return finish();
        setTyping({ id, n });
        timers.current.push(window.setTimeout(() => tick(n + STEP), TICK));
      };
      tick(STEP);
    }, reduce ? 0 : THINK_MS));
  };

  return (
    <div className="da-wrap">
      <div className="da">
        <div className="da-head">
          <span>DEAD AIR <b>/</b> CASE 001</span>
          <span className="da-live"><i aria-hidden="true" /><span className="da-phase">Interrogation</span> <span className="tabular">6:42</span></span>
        </div>

        <div className="da-rail" role="group" aria-label="Suspects">
          {daSuspects.map((x, i) => {
            const questioned = logs[i].some((l) => l.k === "you");
            return (
              <button key={x.id} type="button" className="da-sus" aria-pressed={i === sel} onClick={() => setSel(i)}
                aria-label={`${x.name}, ${x.role}${questioned ? ", questioned" : ""}`}>
                <span className="da-por">
                  <Image src={`/deadair/${x.id}.webp`} alt="" width={72} height={96} unoptimized />
                </span>
                <span className="da-sn">{x.short}{questioned && <i aria-hidden="true" />}</span>
              </button>
            );
          })}
        </div>

        <div className="da-stage">
          <div className="da-id">
            <span className="da-loc">{s.location}</span>
            <span className="da-name">{s.name}</span>
            <span className="da-role">{s.role}</span>
          </div>
          <div className="da-agent" aria-label="Agent state">
            <span><i aria-hidden="true" />Own sandbox</span>
            <span>Private memory · <span className="tabular">{turns}</span> {turns === 1 ? "turn" : "turns"}</span>
            <span>Shared facts · 7 public</span>
          </div>
        </div>

        <div className="da-log" ref={logRef} aria-live="polite" tabIndex={0} aria-label={`Transcript with ${s.short}`}>
          <ul>
            {logs[sel].map((l) => {
              if (l.k === "sys") return <li key={l.id} className="da-sys fade-in">◆ {l.t}</li>;
              if (l.k === "you") return (
                <li key={l.id} className="da-you">
                  <span className="da-who">You</span>
                  {l.ev && <span className="da-ev">Evidence presented · {daClues.broadcast.title}</span>}
                  <p>{l.t}</p>
                </li>
              );
              const cut = typing?.id === l.id ? typing.n : l.t.length;
              return (
                <li key={l.id} className={cx("da-them", l.k === "intro" && "intro")}>
                  <span className="da-who">{s.short}</span>
                  <p>
                    {cut < l.t.length ? (<><span className="sr-only-text">{l.t}</span><span aria-hidden="true">{l.t.slice(0, cut)}</span></>) : l.t}
                  </p>
                </li>
              );
            })}
            {thinking === sel && <li className="da-think" aria-label={`${s.short} is considering`}><i /><i /><i /></li>}
          </ul>
        </div>

        <div className="da-ask" role="group" aria-label={`Questions for ${s.short}`}>
          {s.questions.map((q, qi) => {
            const key = `${s.id}:${qi}`;
            const done = asked.includes(key);
            return (
              <button key={key} type="button" className="da-q" aria-disabled={done || busy || undefined}
                onClick={() => ask(key, q.q, q.a, q.unlock, false)}>
                {q.q}
              </button>
            );
          })}
          <button type="button" className="da-q da-present" aria-disabled={asked.includes(`${s.id}:p`) || busy || undefined}
            onClick={() => ask(`${s.id}:p`, "What do you make of this?", s.present.a, s.present.unlock, true)}>
            Present: {daClues.broadcast.title}
          </button>
        </div>

        <div className="da-file">
          <span className="da-fk">Case file <span className="tabular">{found.length}/5</span></span>
          <ul>
            {found.map((c) => (
              <li key={c} className={cx(c === fresh && "new")} title={daClues[c].detail}>{daClues[c].title}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="da-note">Switch suspects and each keeps its own memory. Clues unlock by server rules, never by the model. Lines from Case 001.</p>
    </div>
  );
}
