import { Fragment, type CSSProperties, type ReactNode } from "react";
import { cx } from "@/lib/cx";

type Props<T> = {
  items: readonly T[];
  render: (item: T, hidden: boolean) => ReactNode;
  durationS: number;
  reverse?: boolean;
  gap?: number;
  className?: string;
  label?: string;
};

/** List rendered twice; the track moves by half. The copy is hidden from AT and focus. */
export function Marquee<T>({ items, render, durationS, reverse, gap = 14, className, label }: Props<T>) {
  return (
    <div className={cx("mq", className)} role={label ? "region" : undefined} aria-label={label}>
      <div className={cx("mqt", reverse && "rev")} style={{ "--dur": `${durationS}s`, "--gap": `${gap}px` } as CSSProperties}>
        {items.map((it, i) => <Fragment key={`a${i}`}>{render(it, false)}</Fragment>)}
        {items.map((it, i) => <Fragment key={`b${i}`}>{render(it, true)}</Fragment>)}
      </div>
    </div>
  );
}
