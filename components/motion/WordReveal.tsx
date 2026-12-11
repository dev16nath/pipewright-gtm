import { Fragment } from "react";
import { vars } from "@/lib/style";
import s from "./WordReveal.module.css";

type WordRevealProps = {
  /** Lines as broken in the design; they flow freely on phones. */
  lines: readonly string[];
  /** "load" plays with the hero; "scroll" waits for its [data-trigger] parent. */
  play?: "load" | "scroll";
  /** Gap between words, ms. */
  stagger?: number;
  /** Delay before the first word, ms (added to --intro on load). */
  start?: number;
};

/**
 * Each word rises out of its own clip, one after another. Text stays real
 * text, so it reads, wraps and selects normally.
 */
export function WordReveal({ lines, play = "load", stagger = 55, start = 0 }: WordRevealProps) {
  let index = 0;
  return (
    <>
      {lines.map((line, l) => (
        <Fragment key={line}>
          {l > 0 && " "}
          <span className="ln">
            {line.split(" ").map((word, w) => {
              const i = index++;
              return (
                <Fragment key={`${word}-${w}`}>
                  {w > 0 && " "}
                  <span className={s.clip}>
                    <span
                      className={play === "load" ? s.wordLoad : s.wordScroll}
                      style={vars({ "--wd": `${start + i * stagger}ms` })}
                    >
                      {word}
                    </span>
                  </span>
                </Fragment>
              );
            })}
          </span>
        </Fragment>
      ))}
    </>
  );
}
