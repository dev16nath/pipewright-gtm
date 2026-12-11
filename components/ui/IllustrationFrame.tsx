import type { ReactNode } from "react";
import { cx, vars } from "@/lib/style";
import s from "./IllustrationFrame.module.css";

type IllustrationFrameProps = {
  /** Artwork size from Figma. */
  width: number;
  height: number;
  /** Height of the dotted frame the artwork sits in (bottom aligned). */
  frameHeight: number;
  /** Colour the dots fade into at the bottom. */
  fade?: string;
  className?: string;
  children: ReactNode;
};

/**
 * Dotted backdrop (2px dots on a 16px grid) with a bottom fade, and a
 * fixed-size piece of artwork centred along the bottom edge. The artwork
 * scales down uniformly when the cell is narrower than the design.
 */
export function IllustrationFrame({
  width,
  height,
  frameHeight,
  fade = "#1c1c1b",
  className,
  children,
}: IllustrationFrameProps) {
  return (
    <div className={cx(s.container, className)}>
      <div
        className={s.frame}
        data-trigger
        data-loop
        style={vars({
          "--w": `${width}px`,
          "--h": `${height}px`,
          "--fh": `${frameHeight}px`,
          "--fade": fade,
        })}
      >
        <div className={s.art} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
