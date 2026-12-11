import type { ReactNode } from "react";
import { cx } from "@/lib/style";
import s from "./Button.module.css";

type Variant = "primary" | "secondary" | "nav";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

/**
 * Figma "Button / Small / Primary" and "Nav item", plus a grey secondary.
 * Primary and secondary lead with a status pixel on hover (the same marker
 * as Sent / Done in the illustrations). Nav items share one gliding
 * highlight instead (see Hero + motion/navGlide.ts).
 */
export function Button({ href, children, variant = "primary", className }: ButtonProps) {
  const lead = variant !== "nav";
  return (
    <a href={href} className={cx(s.button, s[variant], lead && s.lead, className)}>
      {lead && <span className={s.pixel} aria-hidden="true" />}
      <span className={s.label}>{children}</span>
    </a>
  );
}
