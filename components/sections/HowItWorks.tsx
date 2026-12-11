import type { ReactNode } from "react";
import { cx } from "@/lib/style";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IllustrationFrame } from "@/components/ui/IllustrationFrame";
import { MeetingsArt, SignalsArt, SystemArt } from "@/components/illustrations/StepArt";
import { StepStack } from "./StepStack";
import s from "./HowItWorks.module.css";

const STEPS: { title: [string, string]; body: string; art: ReactNode }[] = [
  {
    title: ["Find the accounts", "that moved"],
    body: "Funding rounds, new hires and tool changes, tracked across your market every day and scored before anyone reaches out.",
    art: <SignalsArt />,
  },
  {
    title: ["Run them through", "one workflow"],
    body: "Clay, your CRM and your sequencer share one record, so the signal travels from research to outreach without anyone copying it across.",
    art: <SystemArt />,
  },
  {
    title: ["Meetings land", "on the calendar"],
    body: "Replies reach the right rep and show up as booked calls, not threads that sit in an inbox.",
    art: <MeetingsArt />,
  },
];

/** 03 How it works (Figma 178:1990, pinned states 169:1990 / 169:2084) */
export function HowItWorks() {
  return (
    <section id="how-it-works" className="section" aria-labelledby="how-title">
      <SectionHeading
        id="how-title"
        lines={["Three steps,", "one system."]}
        sub="We find the accounts that are ready, connect the tools that reach them, and hand you a pipeline that keeps running."
      />
      <StepStack>
        {STEPS.map((step, i) => (
          <div key={step.body} className={s.slot} role="listitem" data-step-slot data-reveal>
            <article className={cx(s.card, "hover-card")} data-step-card>
              <div className={s.copy} data-step-copy>
                <div className={s.copyTop}>
                  <h3 className={s.title}>
                    <span className="ln">{step.title[0]}</span> <span className="ln">{step.title[1]}</span>
                  </h3>
                  <p className={s.body}>{step.body}</p>
                </div>
                <div className={s.progress} role="img" aria-label={`Step ${i + 1} of ${STEPS.length}`}>
                  {STEPS.map((_, d) => (
                    <span key={d} className={cx(s.dot, d === i && s.dotOn)} />
                  ))}
                </div>
              </div>
              <div className={s.illus}>
                <IllustrationFrame width={576} height={420} frameHeight={480} fade="#1f1f1e">
                  {step.art}
                </IllustrationFrame>
              </div>
            </article>
          </div>
        ))}
      </StepStack>
    </section>
  );
}
