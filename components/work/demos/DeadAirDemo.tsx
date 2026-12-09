"use client";
import { useState } from "react";
import { deadAir } from "@/content/demos";
import { DemoPanel } from "./DemoPanel";

export function DeadAirDemo() {
  const [who, setWho] = useState(deadAir.defaultSuspect);
  const [shown, setShown] = useState(false);
  const s = deadAir.suspects[who];
  const broke = shown && !!s.breaks;
  return (
    <DemoPanel label="Vesper House · Case 001" note="6:42 left" dot="#C2380A">
      <div className="chips" role="group" aria-label="Suspect">
        {deadAir.suspects.map((x, i) => (
          <button key={x.name} type="button" className="dbtn chip" aria-pressed={i === who} onClick={() => { setWho(i); setShown(false); }}>
            {x.name}
          </button>
        ))}
        <span className="note" style={{ paddingLeft: 2 }}>+2 more</span>
      </div>
      <div className="bubble">{deadAir.question}</div>
      <div aria-live="polite" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <p className="reply fade-in" key={`${who}-${shown}`}><strong>{s.name}:</strong> {shown ? s.shown : s.line}</p>
        {broke && (
          <span className="badge fade-in"><i aria-hidden="true" />Contradiction found · clue unlocked</span>
        )}
      </div>
      <button type="button" className="dbtn" aria-pressed={shown} onClick={() => setShown((v) => !v)} style={{ alignSelf: "flex-start", boxShadow: "inset 0 0 0 1px rgba(14,14,13,.14)" }}>
        {shown ? "Take back" : "Present"}: {deadAir.clue}
      </button>
      <span className="note">Clues unlock by server rules, never by the model. Each suspect remembers only what you showed them. Sample lines.</span>
    </DemoPanel>
  );
}
