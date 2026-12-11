import { Fragment } from "react";
import { cx, delay } from "@/lib/style";
import s from "./SectionHeading.module.css";

type SectionHeadingProps = {
  id?: string;
  /** Lines as broken in the design. They flow freely on phones. */
  lines: readonly string[];
  sub: string;
  className?: string;
};

/** Section title (40/48) + supporting line (16/24), inset 40px from the rail. */
export function SectionHeading({ id, lines, sub, className }: SectionHeadingProps) {
  return (
    <div className={cx(s.heading, className)}>
      <h2 id={id} className={s.title} data-reveal>
        {lines.map((line, i) => (
          <Fragment key={line}>
            {i > 0 && " "}
            <span className="ln">{line}</span>
          </Fragment>
        ))}
      </h2>
      <p className={s.sub} data-reveal style={delay(80)}>
        {sub}
      </p>
    </div>
  );
}
