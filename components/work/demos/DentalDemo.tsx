"use client";
import { useState } from "react";
import { dxStages } from "@/content/demos";
import { cx } from "@/lib/cx";

const LOWER_LEFT = [31, 32, 33, 34, 35, 36, 37, 38];

export function DentalDemo() {
  const [i, setI] = useState(0);
  const st = dxStages[i];
  const last = i === dxStages.length - 1;

  return (
    <div className="dx">
      <div className="dx-head">
        <span><i aria-hidden="true" />Sample clinic · Gurugram</span>
        <span>Patient · Priya S.</span>
      </div>

      <ol className="dx-steps" aria-label="Patient journey">
        {dxStages.map((x, n) => (
          <li key={x.id}>
            <button type="button" className={cx("dx-step", n < i && "past")} aria-current={n === i ? "step" : undefined}
              aria-label={`Step ${n + 1}, ${x.label}`} onClick={() => setI(n)}>
              <span className="dx-num tabular" aria-hidden="true">{n + 1}</span>
              <span className="dx-lab">{x.label}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className="dx-stage" aria-live="polite">
        <div className="fade-in" key={st.id}>
          <div className="dx-top">
            <span className="dx-role">{st.role}</span>
            <span className="dx-title">{st.title}</span>
          </div>

          {st.id === "chair" && (
            <div className="dx-teeth" aria-label="Lower left teeth, 36 flagged">
              {LOWER_LEFT.map((t) => (
                <span key={t} className={cx(t === 36 && "hot")}>{t}</span>
              ))}
            </div>
          )}

          <dl className="dx-rows">
            {st.rows.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>

          <div className={cx("dx-ai", st.ai.kind === "Automation" && "auto")}>
            <span className="dx-kind">{st.ai.kind === "Automation" ? "⟳" : "✦"} {st.ai.kind}</span>
            <p>{st.ai.text}</p>
            {st.ai.review && <span className="dx-review">{st.ai.review}</span>}
          </div>
        </div>
      </div>

      <div className="dx-foot">
        <span className="dx-tenant">Tenant-scoped data · AI sees only what this role can</span>
        <button type="button" className="dx-next" onClick={() => setI(last ? 0 : i + 1)}>
          {last ? "Start over" : `Next: ${dxStages[i + 1].label}`} <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
