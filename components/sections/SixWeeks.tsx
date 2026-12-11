import { cx, growDelay, vars } from "@/lib/style";
import { SectionHeading } from "@/components/ui/SectionHeading";
import s from "./SixWeeks.module.css";

const WEEKS = [1, 2, 3, 4, 5, 6];
const CURRENT_WEEK = 3;

type Phase = {
  title: string;
  meta: string;
  column: string;
  status?: { text: string; dot?: boolean; weight?: "medium" | "regular" };
  progress?: number;
  handover?: boolean;
};

const PHASES: Phase[] = [
  {
    title: "Map your market and signals",
    meta: "12 triggers defined",
    column: "1 / span 2",
    status: { text: "Done", dot: true },
  },
  {
    title: "Build Clay workflows and CRM",
    meta: "4 tables, 18 fields",
    column: "2 / span 3",
    status: { text: "60%" },
    progress: 0.6,
  },
  {
    title: "Write and launch sequences",
    meta: "6 sequences, ready to edit",
    column: "4 / span 2",
    status: { text: "Next", weight: "regular" },
  },
  { title: "Hand over", meta: "Playbook, walkthrough", column: "5 / span 2", handover: true },
];

/** 06 Six weeks (Figma 168:1983) */
export function SixWeeks() {
  return (
    <section className="section" aria-labelledby="weeks-title">
      <SectionHeading
        id="weeks-title"
        lines={["Six weeks,", "start to handover."]}
        sub="A fixed plan with one review every week. You see the system working before we hand it over."
      />
      <div className={s.scroller} role="region" aria-label="Six-week project timeline" tabIndex={0}>
        <div className={s.timeline} data-trigger data-loop>
          <div className={s.columns} aria-hidden="true">
            {WEEKS.map((week) => (
              <span key={week} className={cx(week === CURRENT_WEEK && s.current)} />
            ))}
          </div>

          {WEEKS.map((week) => (
            <div key={week} className={s.week} style={{ gridColumn: week }}>
              Week {week}
              {week === CURRENT_WEEK && (
                <span className={cx(s.today, "drop-in")} style={growDelay(650)}>
                  Today
                  <span className={s.todayPing} aria-hidden="true" />
                </span>
              )}
            </div>
          ))}

          <span className={cx(s.todayLine, "grow-y", "grow-y-top")} style={growDelay(250)} aria-hidden="true">
            <span className={s.todayRun} />
          </span>

          {PHASES.map((phase, i) => (
            <div
              key={phase.title}
              className={cx(s.phase, phase.handover && s.handover)}
              style={{ gridColumn: phase.column, gridRow: i + 2, ...vars({ "--pd": `${i * 110}ms` }) }}
            >
              <div className={s.phaseText}>
                <span className={s.phaseTitle}>{phase.title}</span>
                <span className={s.phaseMeta}>{phase.meta}</span>
              </div>
              {phase.status && (
                <span className={cx(s.status, phase.status.weight === "regular" && s.statusRegular)}>
                  {phase.status.dot && <span className={s.dot} />}
                  {phase.status.text}
                </span>
              )}
              {phase.progress !== undefined && (
                <span
                  className={cx(s.progress, "grow-x")}
                  style={{ width: `${phase.progress * 100}%`, ...growDelay(700) }}
                  aria-hidden="true"
                >
                  <span className={s.progressRun} />
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
