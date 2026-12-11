import type { CSSProperties } from "react";

/** Join class names, skipping falsy values. */
export function cx(...names: Array<string | false | null | undefined>) {
  return names.filter(Boolean).join(" ");
}

/** Typed helper for CSS custom properties in `style`. */
export function vars(values: Record<`--${string}`, string | number>): CSSProperties {
  return values as CSSProperties;
}

/** Stagger delay for [data-reveal] elements. */
export function delay(ms: number): CSSProperties {
  return vars({ "--d": `${ms}ms` });
}

/** Delay for .grow-x / .grow-y / .drop-in children. */
export function growDelay(ms: number): CSSProperties {
  return vars({ "--gd": `${ms}ms` });
}
