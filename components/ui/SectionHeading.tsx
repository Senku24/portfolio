import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

export function SectionHeading({ n, title, aside, tight, id }: { n: string; title: string; aside?: ReactNode; tight?: boolean; id?: string }) {
  return (
    <div className={cx("sec-head", tight && "tight")}>
      <h2 className="sec-h2" id={id}><span className="sec-n">{n}</span>{title}</h2>
      {aside}
    </div>
  );
}
