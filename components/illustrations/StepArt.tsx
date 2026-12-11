import { Fragment } from "react";
import { cx } from "@/lib/style";
import { ClayGlyph, CrmGlyph, Cursor, SequencerGlyph } from "./parts";
import s from "./illus.module.css";

/* All three pieces are 576 × 420, the 1.5× instances used in "How it works". */

/* ------------------------------------------------ Page / Signals */

const SIGNALS = [
  { letter: "A", tile: "var(--cobalt)", ink: false, title: "Acme raised Series B", meta: "Funding, 2h", fresh: true },
  { letter: "N", tile: "var(--mint)", ink: true, title: "Nova hired a Head of RevOps", meta: "Hiring, 1d" },
  { letter: "K", tile: "#fff", ink: true, title: "Kite moved to HubSpot", meta: "Tech stack, 3d" },
];

export function SignalsArt() {
  return (
    <div className={s.box}>
      <div
        className={cx(s.panel, s.lg)}
        style={{ left: 66, top: 48, width: 444, height: 405, padding: "24px 30px 0", overflow: "hidden" }}
      >
        <div className={s.between} style={{ height: 33 }}>
          <span className={s.m19}>Signals</span>
          <span
            className={s.chip}
            style={{ width: 76.5, height: 33, gap: 9, padding: "0 0 0 13.5px", borderRadius: 6 }}
          >
            <span className={cx(s.pixel, s.pixelLg, s.pulse)} />
            <span className={s.m16} style={{ color: "inherit" }}>
              Live
            </span>
          </span>
        </div>
        <div className={s.ruleLg} style={{ marginTop: 21 }} />
        {SIGNALS.map((item, i) => (
          <Fragment key={item.letter}>
            {i > 0 && <div className={s.ruleLg} />}
            <div className={s.row} style={{ height: 102, gap: 18 }}>
              <span
                className={cx(s.tile, s.m16, item.ink && s.ink)}
                style={{ width: 42, height: 42, borderRadius: 6, background: item.tile }}
              >
                {item.letter}
              </span>
              <span className={s.stack} style={{ gap: 6, paddingTop: 4 }}>
                <span className={s.m19}>{item.title}</span>
                <span className={s.r16}>{item.meta}</span>
              </span>
              {item.fresh && <span className={cx(s.end, s.pixel, s.pixelLg)} />}
            </div>
          </Fragment>
        ))}
      </div>
      <Cursor x={438} y={267} label="You" large />
    </div>
  );
}

/* ------------------------------------------------ Page / System */

const SYSTEM = [
  { label: "Clay", status: "Raised Series B", glyph: <ClayGlyph scale={1.5} /> },
  { label: "CRM", status: "Stage: Qualified", glyph: <CrmGlyph scale={1.5} /> },
  { label: "Sequencer", status: "Step 2 of 4", glyph: <SequencerGlyph scale={1.5} /> },
];

export function SystemArt() {
  const row = { left: 66, width: 444 };
  return (
    <div className={s.box}>
      <span className={s.abs} style={{ left: 99, top: 108, width: 6, height: 240, background: "var(--mint)" }} />
      <div className={cx(s.listRow, s.listRowLg, s.raised)} style={{ ...row, top: 36 }}>
        <span className={cx(s.tile, s.tileLg, s.mint, s.m16, s.ink)}>MC</span>
        <span className={s.m19}>Maya Chen</span>
        <span className={cx(s.end, s.r16)}>Acme, VP Sales</span>
      </div>
      {SYSTEM.map((item, i) => (
        <div key={item.label} className={cx(s.listRow, s.listRowLg)} style={{ ...row, top: 132 + i * 96 }}>
          {item.glyph}
          <span className={s.m19}>{item.label}</span>
          <span className={s.end} style={{ gap: 12 }}>
            <span className={cx(s.pixel, s.pixelLg)} />
            <span className={s.m18}>{item.status}</span>
          </span>
        </div>
      ))}
      <Cursor x={474} y={297} label="RevOps" large />
    </div>
  );
}

/* ------------------------------------------------ Page / Meetings */

const HOURS = [
  { label: "9:00", line: 90 },
  { label: "10:00", line: 162 },
  { label: "11:00", line: 234 },
  { label: "12:00", line: 306 },
];

export function MeetingsArt() {
  return (
    <div className={s.box}>
      <div className={cx(s.panel, s.lg)} style={{ left: 48, top: 66, width: 450, height: 390 }}>
        <div className={s.between} style={{ padding: "21px 24px 0" }}>
          <span className={s.m19}>Thursday</span>
          <span className={s.r16}>Nov 6</span>
        </div>
        {HOURS.map((hour) => (
          <Fragment key={hour.label}>
            <span className={cx(s.abs, s.r16)} style={{ left: 24, top: hour.line - 11 }}>
              {hour.label}
            </span>
            <span
              className={s.abs}
              style={{ left: 84, top: hour.line, width: 342, height: 1.5, background: "var(--track)" }}
            />
          </Fragment>
        ))}
        <div
          className={cx(s.abs, s.row, s.m16)}
          style={{ left: 90, top: 126, width: 330, height: 51, paddingLeft: 15, borderRadius: 6, background: "var(--cobalt)" }}
        >
          Intro call, Acme
        </div>
        <div
          className={cx(s.abs, s.row, s.m16, s.ink)}
          style={{ left: 90, top: 240, width: 330, height: 60, paddingLeft: 15, borderRadius: 6, background: "var(--mint)" }}
        >
          Demo, Nova
        </div>
      </div>
      <div
        className={cx(s.panel, s.lg, s.toast, s.row)}
        style={{ left: 294, top: 30, width: 258, height: 84, padding: 18, gap: 15 }}
      >
        <span
          className={cx(s.raised, s.row)}
          style={{
            width: 48,
            height: 48,
            flexShrink: 0,
            justifyContent: "center",
            borderRadius: 6,
            boxShadow: "inset 0 1.5px 0 0 rgba(255,255,255,0.09)",
          }}
        >
          <span className={cx(s.pixel, s.pixelLg)} />
        </span>
        <span className={s.stack} style={{ gap: 3 }}>
          <span className={s.m19}>Meeting booked</span>
          <span className={s.r16}>Maya Chen, Acme</span>
        </span>
      </div>
    </div>
  );
}
