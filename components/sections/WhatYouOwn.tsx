import { delay } from "@/lib/style";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OwnChecklist } from "./OwnChecklist";
import s from "./WhatYouOwn.module.css";

const ITEMS = [
  { title: "Clay tables and workflows", body: "In your workspace, with your credits." },
  { title: "Sequences and copy", body: "In your sequencer, ready to edit." },
  { title: "CRM fields, stages and views", body: "Set up in your CRM, not ours." },
  { title: "A written playbook", body: "How it all fits, and what to check each week." },
];

/** 07 What you own (Figma 238:6632). Checkpoints tick as you scroll. */
export function WhatYouOwn() {
  return (
    <section className="section" aria-labelledby="own-title">
      <div className={s.layout}>
        <SectionHeading
          id="own-title"
          lines={["Everything we build", "is yours."]}
          sub="It lives in your tools and your accounts. If you stop working with us, nothing goes dark."
        />
        <OwnChecklist wrapClassName={s.listWrap} className={s.list} fillClassName={s.fill}>
          {ITEMS.map((item, i) => (
            // Server state = the Figma frame (first item done); the client
            // takes over and ticks items as they are scrolled past.
            <li
              key={item.title}
              className={s.item}
              data-own-item
              data-done={i === 0 ? "" : undefined}
              data-current={i === 0 ? "" : undefined}
            >
              <div className={s.itemInner} data-reveal style={delay(i * 70)}>
                <span className={s.box} data-own-box aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      className={s.tick}
                      d="M7 12.5L10.5 16L17 8.5"
                      pathLength={1}
                      stroke="#1C1C1B"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div className={s.text}>
                  <h3 className={s.title}>{item.title}</h3>
                  <p className={s.body}>{item.body}</p>
                </div>
              </div>
            </li>
          ))}
        </OwnChecklist>
      </div>
    </section>
  );
}
