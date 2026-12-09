import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

export function DemoPanel({ label, note, dot = "#5F8A00", wide, children, bodyClass }: {
  label: string; note: string; dot?: string; wide?: boolean; children: ReactNode; bodyClass?: string;
}) {
  return (
    <div className={cx("demo", wide && "wide")}>
      <div className="demo-head">
        <span><i className="sq6" style={{ background: dot }} aria-hidden="true" />{label}</span>
        <span className="tabular">{note}</span>
      </div>
      <div className={bodyClass ?? "demo-body"}>{children}</div>
    </div>
  );
}
