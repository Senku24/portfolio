import type { MouseEventHandler, ReactNode } from "react";
import Link from "next/link";
import { cx } from "@/lib/cx";
import { ArrowIcon } from "./Icons";

type Props = {
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  onPointerEnter?: () => void;
  onPointerLeave?: () => void;
  variant: "ink" | "lime" | "ghost" | "none";
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
  "data-b3"?: string;
};

export function SplitButton({ href, onClick, onPointerEnter, onPointerLeave, variant, children, className, ariaLabel, ...rest }: Props) {
  const cls = cx("btn", variant !== "none" && `btn-${variant}`, className);
  const inner = (
    <>
      <span className="bf"><span className="bl">{children}</span></span>
      <span className="bk"><ArrowIcon /></span>
    </>
  );
  if (href) {
    const external = /^https?:/.test(href);
    if (external) {
      return <a href={href} className={cls} onClick={onClick} aria-label={ariaLabel} target="_blank" rel="noopener noreferrer" {...rest}>{inner}</a>;
    }
    if (href.startsWith("/") && !href.startsWith("/#")) {
      return <Link href={href} className={cls} onClick={onClick} aria-label={ariaLabel} {...rest}>{inner}</Link>;
    }
    return <a href={href} className={cls} onClick={onClick} aria-label={ariaLabel} {...rest}>{inner}</a>;
  }
  return (
    <button type="button" className={cls} onClick={onClick} onPointerEnter={onPointerEnter} onPointerLeave={onPointerLeave} aria-label={ariaLabel} {...rest}>
      {inner}
    </button>
  );
}
