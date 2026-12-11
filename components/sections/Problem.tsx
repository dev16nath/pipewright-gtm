import type { ReactNode } from "react";
import { cx, delay } from "@/lib/style";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IllustrationFrame } from "@/components/ui/IllustrationFrame";
import { DisconnectedArt, RampArt, ResetArt } from "@/components/illustrations/ProblemArt";
import g from "./grid.module.css";

const CELLS: { title: string; body: string; art: ReactNode }[] = [
  {
    title: "SDR hires that never ramp",
    body: "New reps take months to ramp and spend the week finding who to email.",
    art: <RampArt />,
  },
  {
    title: "Tools that don’t talk",
    body: "Your CRM, Clay and sequencer each hold a piece, and nobody connects them.",
    art: <DisconnectedArt />,
  },
  {
    title: "Pipeline that resets",
    body: "Lists go stale, sequences end, and every month starts from zero.",
    art: <ResetArt />,
  },
];

/** 02 Problem (Figma 168:1747) */
export function Problem() {
  return (
    <section className="section" aria-labelledby="problem-title">
      <SectionHeading
        id="problem-title"
        lines={["Most outbound breaks", "before the first email."]}
        sub="The team is fine and the tools are fine. What is missing is the system that connects them."
      />
      <div className={cx(g.lined, g.three, g.afterHeading)}>
        {CELLS.map((cell, i) => (
          <article key={cell.title} className={cx(g.cell, "hover-card")} data-hover-card>
            <div className={g.inner} data-reveal style={delay(i * 80)}>
              <IllustrationFrame width={384} height={280} frameHeight={300}>
                {cell.art}
              </IllustrationFrame>
              <div className={cx(g.text, g.ruled)}>
                <h3 className={g.cellTitle}>{cell.title}</h3>
                <p className={g.cellBody}>{cell.body}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
