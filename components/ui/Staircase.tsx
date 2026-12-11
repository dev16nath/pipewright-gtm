import { cx } from "@/lib/style";
import s from "./Staircase.module.css";

type StaircaseProps = {
  /** "load" plays with the hero (after the intro). "reveal" waits until scrolled into view. */
  play?: "load" | "reveal";
  className?: string;
};

/**
 * The "PIPE" staircase (Figma 168:1737 / 168:2215): three blocks that crop
 * a 1136px "PIPE" wordmark, stepping down into a line that runs off the page.
 * The steps wipe in one after another, like something flowing down the pipe.
 */
export function Staircase({ play = "load", className }: StaircaseProps) {
  return (
    <div
      className={cx(s.stair, play === "load" ? s.onLoad : s.onReveal, className)}
      aria-hidden="true"
      data-trigger={play === "reveal" ? "" : undefined}
    >
      <div className={cx(s.block, s.b1)}>
        <span className={s.glyph}>PIPE</span>
      </div>
      <div className={cx(s.block, s.b2)}>
        <span className={s.glyph}>PIPE</span>
      </div>
      <div className={cx(s.block, s.b3)}>
        <span className={s.glyph}>PIPE</span>
      </div>
      <div className={cx(s.block, s.line)} />
    </div>
  );
}
