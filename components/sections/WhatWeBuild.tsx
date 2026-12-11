import type { ReactNode } from "react";
import { cx, delay } from "@/lib/style";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IllustrationFrame } from "@/components/ui/IllustrationFrame";
import { ClayTableArt, SequenceArt } from "@/components/illustrations/BuildArt";
import g from "./grid.module.css";
import s from "./WhatWeBuild.module.css";

const LARGE: { title: string; body: string; art: ReactNode; liveOnHover?: boolean }[] = [
  {
    title: "Clay workflows",
    body: "Tables that find, enrich and score accounts before anyone writes an email.",
    art: <ClayTableArt />,
    liveOnHover: true,
  },
  {
    // loops on its own, so nothing extra on hover
    title: "Sequences",
    body: "Multi-step outreach written for each signal, with copy your team can edit.",
    art: <SequenceArt />,
  },
];

type Bar = { x: number; y: number; w: number; h: number; c: string };

const SMALL: { title: string; body: string; glyph: Bar[] }[] = [
  {
    title: "Signal tracking",
    body: "Triggers for funding, hiring and stack changes, scored and routed every day.",
    glyph: [
      { x: 8, y: 20, w: 4, h: 4, c: "var(--cobalt)" },
      { x: 14, y: 14, w: 4, h: 10, c: "var(--cobalt)" },
      { x: 20, y: 8, w: 4, h: 16, c: "var(--mint)" },
    ],
  },
  {
    title: "CRM clean-up",
    body: "Fields, stages and owners set up so every record tells the same story.",
    glyph: [
      { x: 8, y: 9, w: 16, h: 3, c: "var(--mint)" },
      { x: 8, y: 15, w: 12, h: 3, c: "#fff" },
      { x: 8, y: 21, w: 8, h: 3, c: "#fff" },
    ],
  },
  {
    title: "Handover docs",
    body: "A written playbook and a recorded walkthrough of everything we built.",
    glyph: [
      { x: 9, y: 7, w: 14, h: 18, c: "var(--tile)" },
      { x: 12, y: 11, w: 8, h: 2, c: "#fff" },
      { x: 12, y: 15, w: 8, h: 2, c: "#fff" },
      { x: 12, y: 19, w: 5, h: 2, c: "var(--mint)" },
    ],
  },
];

/** 04 What we build (Figma 168:1837) */
export function WhatWeBuild() {
  return (
    <section id="what-we-build" className="section" aria-labelledby="build-title">
      <SectionHeading
        id="build-title"
        lines={["What we build."]}
        sub="Five pieces, built in your own tools, that keep running after we leave."
      />
      <div className={cx(g.afterHeading, s.grid)}>
        <div className={cx(g.lined, g.twoWide, s.large)}>
          {LARGE.map((cell, i) => (
            <article key={cell.title} className={cx(g.cell, "hover-card")} data-hover-card={cell.liveOnHover ? "" : undefined}>
              <div className={g.inner} data-reveal style={delay(i * 80)}>
                <IllustrationFrame width={560} height={300} frameHeight={320}>
                  {cell.art}
                </IllustrationFrame>
                <div className={cx(g.text, g.ruled, s.largeText)}>
                  <h3 className={g.cellTitle}>{cell.title}</h3>
                  <p className={g.cellBody}>{cell.body}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className={cx(g.lined, g.three, s.small)}>
          {SMALL.map((cell, i) => (
            <article key={cell.title} className={g.cell}>
              <div className={cx(g.inner, s.smallCell)} data-reveal style={delay(i * 70)}>
                <span className={s.glyph} aria-hidden="true">
                  {cell.glyph.map((bar, b) => (
                    <i key={b} style={{ left: bar.x, top: bar.y, width: bar.w, height: bar.h, background: bar.c }} />
                  ))}
                </span>
                <div className={s.smallText}>
                  <h3 className={g.cellTitle}>{cell.title}</h3>
                  <p className={g.cellBody}>{cell.body}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
