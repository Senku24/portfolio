"use client";
import { useState } from "react";
import { interviewTurns } from "@/content/demos";
import { DemoPanel } from "./DemoPanel";

export function InterviewDemo() {
  const [turn, setTurn] = useState(0);
  const t = interviewTurns[turn];
  return (
    <DemoPanel label="Interview replay · 1 min" note="Sample transcript" bodyClass="turns">
      {interviewTurns.map((x, i) => (
        <button key={x.at} type="button" className="turn" aria-pressed={i === turn} onClick={() => setTurn(i)}>
          <span className="turn-at">{x.at}</span>
          <span className="turn-q">{x.q}</span>
          <span className="turn-a">You: {x.a}</span>
        </button>
      ))}
      <div className="feedback" aria-live="polite">
        <span className="feedback-k"><i aria-hidden="true" />Feedback on {t.at}</span>
        <span className="feedback-v" key={turn}>{t.feedback}</span>
      </div>
      <span className="note" style={{ padding: "2px 2px 0" }}>The API key stays on the server. The browser gets a short-lived Realtime token and talks over WebRTC.</span>
    </DemoPanel>
  );
}
