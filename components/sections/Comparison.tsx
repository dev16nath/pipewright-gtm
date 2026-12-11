import { cx, delay } from "@/lib/style";
import { SectionHeading } from "@/components/ui/SectionHeading";
import s from "./Comparison.module.css";

const LABELS = ["Time to first meetings", "Who owns the system", "What it costs", "When they leave"];

const OPTIONS = [
  {
    name: "Hire an SDR",
    kind: "A full-time hire",
    values: ["Months of ramp", "The rep", "Salary, tools and management", "Start again"],
  },
  {
    name: "Lead-gen agency",
    kind: "An outsourced team",
    values: ["A few weeks", "The agency", "Monthly retainer", "Start again"],
  },
  {
    name: "Pipewright",
    kind: "A system you own",
    values: ["Six weeks", "Your team", "One build fee, optional retainer", "It keeps running"],
    featured: true,
  },
];

/** 05 Comparison (Figma 250:6679) */
export function Comparison() {
  return (
    <section className="section" aria-labelledby="compare-title">
      <SectionHeading
        id="compare-title"
        lines={["Pipewright vs.", "the usual options."]}
        sub="Most teams try hiring or outsourcing first. Here is how the three compare."
      />
      <div className={s.table}>
        {OPTIONS.map((option, col) => (
          <section
            key={option.name}
            className={cx(s.column, option.featured && s.featured)}
            aria-label={option.name}
          >
            <header className={cx(s.cell, s.head)}>
              <h3 className={s.value} data-reveal style={delay(col * 60)}>
                {option.name}
              </h3>
              <p className={s.label} data-reveal style={delay(col * 60 + 40)}>
                {option.kind}
              </p>
            </header>
            <dl className={s.rows}>
              {option.values.map((value, row) => (
                <div key={LABELS[row]} className={s.cell}>
                  <dt className={s.label} data-reveal style={delay(col * 60 + (row + 1) * 50 + 40)}>
                    {LABELS[row]}
                  </dt>
                  <dd className={s.value} data-reveal style={delay(col * 60 + (row + 1) * 50)}>
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </section>
  );
}
