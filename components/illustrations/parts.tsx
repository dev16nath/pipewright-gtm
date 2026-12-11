import type { CSSProperties } from "react";
import { cx, vars } from "@/lib/style";
import s from "./illus.module.css";

/* ---------------------------------------------------------------- Cursor */

/** Delay for the keyframe choreography (`--t`). */
export const at = (ms: number) => vars({ "--t": `${ms}ms` });

type CursorProps = { x: number; y: number; label: string; large?: boolean; enter?: number };

/** Figma "Cursor": cobalt pointer with a name tag. `enter` = glide-in delay (ms). */
export function Cursor({ x, y, label, large, enter }: CursorProps) {
  return (
    <div className={cx(s.cursor, large && s.cursorLg)} style={{ left: x, top: y }} data-cursor>
      <div className={enter === undefined ? undefined : s.cursorIn} style={enter === undefined ? undefined : at(enter)}>
        <CursorBody large={large} label={label} />
      </div>
    </div>
  );
}

function CursorBody({ large, label }: { large?: boolean; label: string }) {
  return (
    <>
      {large ? (
        <svg className={s.pointer} width="15.2229" height="22.7864" viewBox="0 0 15.2229 22.7864" fill="none">
          <path
            d="M0.9 0.900041V21.8864L6.10714 16.316H14.3229L0.9 0.900041Z"
            fill="#3B5BFF"
            stroke="#fff"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg className={s.pointer} width="10.1486" height="15.191" viewBox="0 0 10.1486 15.191" fill="none">
          <path
            d="M0.6 0.600028V14.5909L4.07143 10.8773H9.54857L0.6 0.600028Z"
            fill="#3B5BFF"
            stroke="#fff"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      )}
      <span className={s.tag}>{label}</span>
    </>
  );
}

/* ---------------------------------------------------------------- Glyphs */

const u = (n: number) => `calc(${n}px * var(--s, 1))`;

function Shape({ x, y, w, h, c }: { x: number; y: number; w: number; h: number; c: string }) {
  return <i style={{ left: u(x), top: u(y), width: u(w), height: u(h), background: c }} />;
}

function glyphStyle(bg: string, scale: number): CSSProperties {
  return { background: bg, ...vars({ "--s": scale }) };
}

/** Clay: four squares on cobalt. */
export function ClayGlyph({ scale = 1 }: { scale?: number }) {
  return (
    <span className={s.glyph} style={glyphStyle("var(--cobalt)", scale)}>
      <Shape x={6} y={6} w={5} h={5} c="var(--mint)" />
      <Shape x={13} y={6} w={5} h={5} c="#fff" />
      <Shape x={6} y={13} w={5} h={5} c="#fff" />
      <Shape x={13} y={13} w={5} h={5} c="#fff" />
    </span>
  );
}

/** CRM: three record lines on white. */
export function CrmGlyph({ scale = 1 }: { scale?: number }) {
  return (
    <span className={s.glyph} style={glyphStyle("#fff", scale)}>
      <Shape x={6} y={7} w={12} h={2} c="var(--cobalt)" />
      <Shape x={6} y={11} w={9} h={2} c="var(--ink)" />
      <Shape x={6} y={15} w={6} h={2} c="var(--ink)" />
    </span>
  );
}

/** Sequencer: three descending steps on mint. */
export function SequencerGlyph({ scale = 1 }: { scale?: number }) {
  return (
    <span className={s.glyph} style={glyphStyle("var(--mint)", scale)}>
      <Shape x={5} y={6} w={8} h={5} c="var(--ink)" />
      <Shape x={11} y={11} w={6} h={4} c="var(--ink)" />
      <Shape x={15} y={15} w={4} h={3} c="var(--ink)" />
    </span>
  );
}
