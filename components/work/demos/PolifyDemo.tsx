"use client";
import { useId, useState } from "react";
import { priceOrder } from "@/content/demos";
import { cx } from "@/lib/cx";
import { RollingDigits } from "@/components/ui/RollingDigits";
import { DemoPanel } from "./DemoPanel";

export function PolifyDemo() {
  const [size, setSize] = useState(25);
  const id = useId();
  const r = priceOrder(size);
  const buy = r.verdict === "BUY YES";
  return (
    <DemoPanel label="YES at 62¢" note="Forecast 66–72%" bodyClass="demo-body polify-body">
      <label className="range-label" htmlFor={id}>
        <span>
          <span>Order size</span>
          <span className="range-val">$<RollingDigits value={String(size)} /></span>
        </span>
        <input
          id={id}
          className="range"
          type="range"
          min={25}
          max={400}
          step={25}
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
          aria-valuetext={`$${size}`}
        />
      </label>
      <div className="stats">
        <div><div className="stat-k">Avg price</div><div className="stat-v"><RollingDigits value={r.avg.toFixed(1)} />¢</div></div>
        <div><div className="stat-k">Fees</div><div className="stat-v">$<RollingDigits value={r.fees.toFixed(2)} /></div></div>
        <div><div className="stat-k">Break-even</div><div className="stat-v"><RollingDigits value={r.breakEven.toFixed(1)} />%</div></div>
      </div>
      <div className={cx("verdict", buy && "buy")} aria-live="polite">
        <span className="verdict-k">
          <span>Edge vs. the low end of the forecast</span>
          <span>{r.edge >= 0 ? "+" : "−"}<RollingDigits value={Math.abs(r.edge).toFixed(1)} /> pts</span>
        </span>
        <span className="pill">{r.verdict}</span>
      </div>
      <span className="note">Bigger orders walk up the order book and pay more fees. Below a 2-point edge the answer is PASS. Sample order book.</span>
    </DemoPanel>
  );
}
