import { Fragment } from "react";
import { cx, vars } from "@/lib/style";
import { at, Cursor, SequencerGlyph } from "./parts";
import s from "./illus.module.css";

/* Both pieces are 560 × 300 (Figma "Page / Clay table", "Page / Sequence"). */

/* ------------------------------------------------ Page / Clay table
   Rows enrich one by one, scores count up and 92 warms to mint last.
   Then a soft scan keeps passing down the table (enrichment never stops).
   Hover: live enrichment. The account count ticks up and scores rise as
   new signals land. */

const ACCOUNTS = [
  { company: "Acme", signal: "Raised Series B", score: 92, live: 96, hot: true },
  { company: "Nova", signal: "New Head of RevOps", score: 81, live: 85 },
  { company: "Kite", signal: "Moved to HubSpot", score: 74, live: 79 },
  { company: "Lumen", signal: "Hiring SDRs", score: 68, live: 72 },
];

const columns = { display: "grid", gridTemplateColumns: "136px 248px 1fr", alignItems: "center" } as const;

export function ClayTableArt() {
  return (
    <div className={s.box}>
      <div
        className={cx(s.panel, s.aRise)}
        style={{ left: 40, top: 36, width: 480, height: 300, padding: "0 20px", ...at(0) }}
      >
        <span className={s.scan} style={{ top: 89 }} aria-hidden="true" />
        <div className={s.between} style={{ height: 52 }}>
          <span className={cx(s.m13, s.aRise)} style={at(80)}>
            Accounts
          </span>
          <span className={cx(s.chip, s.aPop)} style={at(160)}>
            <span className={cx(s.pixel, s.pulse)} />
            <span className={s.m11} style={{ color: "inherit" }}>
              Enriched 1,
              <span
                className={s.num}
                style={vars({ "--n": 240 })}
                data-hx="count"
                data-hx-from="240"
                data-hx-to="268"
              />
            </span>
          </span>
        </div>
        <div className={cx(s.rule, s.aGrowX)} style={{ ...at(200), animationDuration: "800ms" }} />
        <div className={s.aRise} style={{ ...columns, height: 35, ...at(240) }}>
          <span className={s.r11}>Company</span>
          <span className={s.r11}>Signal</span>
          <span className={s.r11}>Score</span>
        </div>
        {ACCOUNTS.map((row, i) => {
          const t = 320 + i * 120;
          return (
            <Fragment key={row.company}>
              <div className={cx(s.rule, s.aGrowX)} style={{ ...at(t - 40), animationDuration: "800ms" }} />
              <div style={{ ...columns, height: i === 0 ? 48 : 47 }}>
                <span className={cx(s.m13, s.aSlide)} style={at(t)}>
                  {row.company}
                </span>
                <span className={cx(s.r13, s.white, s.aSlide)} style={at(t + 50)}>
                  {row.signal}
                </span>
                <span className={s.aPop} style={{ display: "flex", ...at(t + 110) }}>
                  <span
                    className={cx(s.tile, s.m12, row.hot && s.ink, row.hot && s.aHot)}
                    style={{
                      width: 40,
                      borderRadius: 4,
                      background: row.hot ? "var(--mint)" : "#3a3a38",
                      ...(row.hot ? at(1000) : null),
                    }}
                  >
                    <span
                      className={s.aCount}
                      style={{ ...at(t + 110), ...vars({ "--to": row.score }), animationDuration: "800ms" }}
                      data-hx="count"
                      data-hx-from={row.score}
                      data-hx-to={row.live}
                    />
                  </span>
                </span>
              </div>
            </Fragment>
          );
        })}
      </div>
      <Cursor x={490} y={150} label="You" enter={1050} />
    </div>
  );
}

/* ------------------------------------------------ Page / Sequence
   Loops every 8s and runs the whole sequence to the end. It starts on the
   Figma state (1 sent, 2 live today). Step 2 sends, the pipe runs on, and
   3 then 4 go live and send in turn. The list glides up one step so 4 stays
   in view. Once all four are sent it resets and step 2 goes live again. */

const STEPS = [
  { n: 2, label: "LinkedIn: Connect with Maya" },
  { n: 3, label: "Email: One idea for the team", day: "Day 6" },
  { n: 4, label: "Call: Ten-minute intro", day: "Day 9" },
];

const ROW_TOP = (n: number) => 24 + n * 64; // 0 = Sequencer, 1–4 = steps

function Sent({ className }: { className?: string }) {
  return (
    <span className={cx(s.row, className)} style={{ gap: 8 }}>
      <span className={s.pixel} />
      <span className={s.m12}>Sent</span>
    </span>
  );
}

export function SequenceArt() {
  const row = { left: 64, width: 432 };
  return (
    <div className={cx(s.box, s.seqBox)}>
      <div className={cx(s.abs, s.seqLoop, s.seqScroll)} style={{ inset: 0 }}>
        {/* Figma pipe: Sequencer → step 1 → step 2, drawn in once */}
        <span
          className={cx(s.abs, s.aGrowDown)}
          style={{ left: 86, top: 72, width: 4, height: 96, background: "var(--mint)", ...at(300), animationDuration: "480ms" }}
        />
        {/* the links into steps 3 and 4, laid as the run reaches them */}
        {[3, 4].map((n) => (
          <span
            key={n}
            className={cx(s.abs, s.seqLink, s.seqLoop, s[`seqLink${n}`])}
            style={{ left: 86, top: ROW_TOP(n) - 16, width: 4, height: 16 }}
          />
        ))}

        <div className={cx(s.listRow, s.raised, s.aSlide)} style={{ ...row, top: ROW_TOP(0), ...at(0) }}>
          <SequencerGlyph />
          <span className={s.m13}>Sequencer</span>
          <span className={cx(s.end, s.r11)}>Series B, VP Sales</span>
        </div>

        <div className={cx(s.listRow, s.aSlide)} style={{ ...row, top: ROW_TOP(1), ...at(70) }}>
          <span className={cx(s.tile, s.m11, s.grey)}>1</span>
          <span className={s.m13}>Email: Saw the Series B</span>
          <Sent className={s.end} />
        </div>

        {STEPS.map((step) => (
          <div
            key={step.n}
            className={cx(s.listRow, s.aSlide)}
            style={{ ...row, top: ROW_TOP(step.n), ...at(step.n * 70) }}
          >
            <span
              className={cx(s.tile, s.m11, step.n === 2 ? s.cobalt : s.grey, s.seqLoop, s[`seqTile${step.n}`])}
              style={{ position: "relative" }}
            >
              {step.n}
              <span className={cx(s.seqPing, s.seqLoop, s[`seqPing${step.n}`])} />
            </span>
            <span className={s.m13}>{step.label}</span>
            {/* every state this step passes through, stacked in one slot */}
            <span className={cx(s.end, s.seqSlot)}>
              {step.day && <span className={cx(s.r12, s.seqLoop, s[`seqDay${step.n}`])}>{step.day}</span>}
              <span className={cx(s.m12, s.seqLoop, s[`seqToday${step.n}`], step.day && s.seqLater)}>Today</span>
              <Sent className={cx(s.seqLoop, s.seqLater, s[`seqSent${step.n}`])} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
