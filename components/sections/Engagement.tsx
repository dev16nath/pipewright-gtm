import { site } from "@/lib/site";
import { cx, delay } from "@/lib/style";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import g from "./grid.module.css";
import s from "./Engagement.module.css";

const PLANS = [
  {
    title: "One fixed fee",
    sub: "Agreed before we start, for the full six weeks.",
    includes: [
      "Signal tracking set up",
      "Clay workflows and scoring",
      "Sequences written and launched",
      "CRM clean-up and the playbook",
    ],
    cta: { label: "Book a call", variant: "primary" as const },
    featured: true,
  },
  {
    title: "Monthly, optional",
    sub: "For teams that want us to keep tuning it.",
    includes: [
      "Weekly signal and copy reviews",
      "New sequences as you grow",
      "Reporting on meetings booked",
      "A shared Slack channel",
    ],
    cta: { label: "Ask about it", variant: "secondary" as const },
  },
];

/** 08 Engagement (Figma 168:2088) */
export function Engagement() {
  return (
    <section className="section" aria-labelledby="engagement-title">
      <SectionHeading
        id="engagement-title"
        lines={["How we work together."]}
        sub="One fixed build, then an optional monthly retainer to keep it running."
      />
      <div className={cx(g.lined, g.two, g.afterHeading)}>
        {PLANS.map((plan, i) => (
          <article key={plan.title} className={cx(g.cell, s.plan, plan.featured && s.featured)}>
            <div className={s.inner} data-reveal style={delay(i * 80)}>
              <div className={s.top}>
                <h3 className={s.title}>{plan.title}</h3>
                <p className={s.sub}>{plan.sub}</p>
              </div>
              <ul className={s.includes}>
                {plan.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Button href={site.links.bookCall} variant={plan.cta.variant}>
                {plan.cta.label}
              </Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
