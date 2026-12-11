import { cx, vars } from "@/lib/style";
import { at, ClayGlyph, CrmGlyph, Cursor, SequencerGlyph } from "./parts";
import s from "./illus.module.css";

/*
  All three pieces are 384 × 280 (Figma "Edge light / …"). Each tells its
  story once, in ~1.6s, when scrolled into view. Hovering the card then
  animates only the live data ([data-hx], see motion/hoverEffects.ts).
*/

const count = (to: number, t: number, duration?: number) => ({
  ...at(t),
  ...vars({ "--to": to }),
  ...(duration ? { animationDuration: `${duration}ms` } : null),
});

/* ------------------------------------------------ Edge light / Ramp
   A rep ramping: the quota bar crawls to 22%, the week's numbers tick up.
   Hover: the ramp keeps crawling (22% → 34%) and research hours pile up
   (31h → 38h) while meetings stay at 2. */

function Stat({
  label,
  value,
  suffix,
  t,
  hoverTo,
}: {
  label: string;
  value: number;
  suffix?: string;
  t: number;
  hoverTo?: number;
}) {
  return (
    <div
      className={cx(s.stack, s.raised, s.aRise)}
      style={{
        width: 112,
        height: 68,
        gap: 8,
        padding: "12px 14px",
        borderRadius: 4,
        boxShadow: "var(--edge)",
        ...at(t),
      }}
    >
      <span className={s.r13}>{label}</span>
      <span className={s.m13}>
        <span
          className={s.aCount}
          style={count(value, t + 120, 1000)}
          data-hx={hoverTo === undefined ? undefined : "count"}
          data-hx-from={value}
          data-hx-to={hoverTo}
        />
        {suffix}
      </span>
    </div>
  );
}

export function RampArt() {
  return (
    <div className={s.box}>
      <div
        className={cx(s.panel, s.back, s.aRise)}
        style={{ left: 84, top: 44, width: 216, height: 220, ...at(0) }}
      />
      <div
        className={cx(s.panel, s.aRise)}
        style={{ left: 56, top: 64, width: 272, height: 240, padding: 20, ...at(90) }}
      >
        <div className={s.row} style={{ gap: 12, height: 36, alignItems: "flex-start" }}>
          <span className={cx(s.tile, s.tileLg, s.mint, s.m13, s.ink, s.aPop)} style={at(260)}>
            AR
          </span>
          <span className={cx(s.stack, s.aRise)} style={{ gap: 2, paddingTop: 1, ...at(320) }}>
            <span className={s.m13}>Alex Reyes</span>
            <span className={s.r13}>SDR, week 9 of 12</span>
          </span>
        </div>
        <div className={cx(s.between, s.aRise)} style={{ marginTop: 24, ...at(400) }}>
          <span className={s.r13}>Ramp to quota</span>
          <span className={s.m13}>
            <span className={s.aCount} style={count(22, 480)} data-hx="count" data-hx-from="22" data-hx-to="34" />%
          </span>
        </div>
        <div style={{ marginTop: 7, height: 8, borderRadius: 2, background: "var(--track)" }}>
          {/* 52px = 22% of the 232px track; ×1.52 = 34% */}
          <div
            className={s.aGrowX}
            style={{ width: 52, height: 8, borderRadius: 2, background: "var(--grad-bar)", ...at(480) }}
            data-hx="grow-x"
            data-hx-to="1.52"
          />
        </div>
        <div className={s.row} style={{ gap: 8, marginTop: 16 }}>
          <Stat label="Researching" value={31} suffix="h" t={600} hoverTo={38} />
          <Stat label="Meetings" value={2} t={680} />
        </div>
      </div>
      <Cursor x={152} y={234} label="Head of Sales" enter={1000} />
    </div>
  );
}

/* ------------------------------------------------ Edge light / Disconnected
   The tools line up and the pipe connects… then slips out of line, while
   the Clay signal keeps blinking with nowhere to go.
   Hover: the slipped pieces keep snapping into line, flickering and
   slipping back out. They almost connect, but never do. */

const pipe = (left: number, top: number, height: number, t: number, slipped?: number) => (
  <span
    className={cx(s.abs, slipped === undefined ? s.aGrowDown : s.aSlip)}
    style={{ left, top, width: 4, height, background: "var(--cobalt)", ...at(t) }}
    data-hx={slipped === undefined ? undefined : "glitch"}
    data-hx-i={slipped}
  />
);

export function DisconnectedArt() {
  const row = { left: 44, width: 296 };
  return (
    <div className={s.box}>
      <div className={cx(s.listRow, s.raised, s.aSlide)} style={{ ...row, top: 24, ...at(0) }}>
        <span className={cx(s.tile, s.mint, s.m13, s.ink)}>M</span>
        <span className={s.m13}>Maya Chen</span>
        <span className={cx(s.end, s.r13)}>Acme, VP Sales</span>
      </div>
      <div className={cx(s.listRow, s.aSlide)} style={{ ...row, top: 88, ...at(90) }}>
        <ClayGlyph />
        <span className={s.m13}>Clay</span>
        <span className={s.end} style={{ gap: 6 }}>
          <span className={cx(s.pixel, s.pulse)} />
          <span className={s.m13}>Raised Series B</span>
        </span>
      </div>
      <div className={cx(s.listRow, s.aSlide)} style={{ ...row, top: 152, ...at(180) }}>
        <CrmGlyph />
        <span className={s.m13}>CRM</span>
        <span className={cx(s.end, s.r13)}>Stage: none</span>
      </div>
      <div className={cx(s.listRow, s.aSlide)} style={{ ...row, top: 216, ...at(270) }}>
        <SequencerGlyph />
        <span className={s.m13}>Sequencer</span>
        <span className={cx(s.end, s.r13)}>Not enrolled</span>
      </div>
      {pipe(66, 72, 16, 420)}
      {pipe(66, 136, 7, 640)}
      {pipe(74, 145, 7, 680, 0)}
      {pipe(66, 200, 7, 760)}
      {pipe(74, 209, 7, 800, 1)}
      <Cursor x={296} y={188} label="RevOps" enter={1150} />
    </div>
  );
}

/* ------------------------------------------------ Edge light / Reset
   Three months of meetings climb… then the list expires and it starts over.
   Hover: every bar rises and falls out of phase, like live numbers. */

const GROUPS = [
  { x: 15, month: "Apr", labelX: 47 },
  { x: 119, month: "May", labelX: 150 },
  { x: 223, month: "Jun", labelX: 255 },
];
const BARS = [18, 40, 62, 84];

export function ResetArt() {
  return (
    <div className={s.box}>
      <div className={cx(s.panel, s.aRise)} style={{ left: 32, top: 48, width: 320, height: 260, ...at(0) }}>
        <span className={cx(s.abs, s.m13, s.aRise)} style={{ left: 20, top: 18, ...at(100) }}>
          Meetings booked
        </span>
        <span
          className={cx(s.abs, s.aGrowX)}
          style={{ left: 20, top: 176, width: 280, height: 2, borderRadius: 1, background: "var(--track)", ...at(160) }}
        />
        {GROUPS.map((group, g) => (
          <div key={group.month}>
            {BARS.map((height, b) => (
              <span
                key={height}
                className={cx(s.abs, s.aGrowY)}
                style={{
                  left: group.x + b * 22,
                  top: 176 - height,
                  width: 16,
                  height,
                  borderRadius: "1px 1px 0 0",
                  background: b === 3 ? "var(--grad-bar-mint)" : "var(--grad-bar)",
                  ...at(280 + (g * 4 + b) * 55),
                }}
                data-hx="wave"
                data-hx-i={g * 4 + b}
              />
            ))}
            <span className={cx(s.abs, s.r13, s.aRise)} style={{ left: group.labelX, top: 186, ...at(320 + g * 200) }}>
              {group.month}
            </span>
          </div>
        ))}
      </div>
      <div
        className={cx(s.panel, s.toast, s.row, s.aDrop)}
        style={{ left: 196, top: 24, width: 168, height: 56, padding: 12, gap: 10, ...at(1250) }}
      >
        <span
          className={s.glyph}
          style={{ width: 32, height: 32, borderRadius: 4, background: "var(--grad-icon)" }}
        >
          <i style={{ left: 9, top: 10, width: 14, height: 3, background: "var(--cobalt)" }} />
          <i style={{ left: 9, top: 15, width: 10, height: 3, background: "#6a6a65" }} />
          <i style={{ left: 9, top: 20, width: 6, height: 3, background: "#6a6a65" }} />
        </span>
        <span className={s.stack} style={{ gap: 1 }}>
          <span className={s.m13}>List expired</span>
          <span className={s.r13}>1,240 contacts</span>
        </span>
      </div>
    </div>
  );
}
