"use client";
import { useState } from "react";
import { deskCopy, desks, type DeskState } from "@/content/demos";
import { cx } from "@/lib/cx";
import { DemoPanel } from "./DemoPanel";

const booked = (s: DeskState) => s === "confirmed" || s === "moved";

export function DentalDemo() {
  const [state, setState] = useState<[DeskState, DeskState]>(["idle", "idle"]);

  const act = (i: 0 | 1) => {
    setState((cur) => {
      const me = cur[i], other = cur[i === 0 ? 1 : 0];
      const next = [...cur] as [DeskState, DeskState];
      if (me === "idle") next[i] = booked(other) ? "conflict" : "confirmed";
      else if (me === "conflict") next[i] = "moved";
      return next;
    });
  };

  return (
    <DemoPanel label="Chair 2 · Tue 10:30 · Dr. Iyer" note="Sample clinic">
      <div className="desks" aria-live="polite">
        {desks.map((d, i) => {
          const s = state[i];
          const done = booked(s);
          return (
            <div key={d.label} className={cx("desk", done && "ok", s === "conflict" && "bad")}>
              <span className="desk-label">{d.label}</span>
              <span className="desk-name">{d.name}</span>
              <span className="desk-msg">{deskCopy[s].msg}</span>
              <button
                type="button"
                className={cx("dbtn", done ? "done" : s === "idle" && "go")}
                aria-disabled={done || undefined}
                onClick={() => !done && act(i as 0 | 1)}
              >
                {deskCopy[s].btn}
              </button>
            </div>
          );
        })}
      </div>
      <div className="chips" style={{ gap: 8 }}>
        <button type="button" className="dbtn on" onClick={() => setState(["confirmed", "conflict"])}>Both press Book at once</button>
        <button type="button" className="dbtn text" onClick={() => setState(["idle", "idle"])}>Start over</button>
      </div>
      <span className="note">Every booking is checked for chair and dentist conflicts on the server, inside the clinic&apos;s own tenant data, so the second request can&apos;t double-book.</span>
    </DemoPanel>
  );
}
