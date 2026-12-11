/**
 * Hover "live data" effects for illustration cards. The entrance plays once
 * on scroll; hovering a [data-hover-card] then animates only the data inside
 * it (bars ramp, counters tick, charts move). Leaving eases every value back
 * to the design state from wherever it currently is, so it never snaps.
 *
 * Markup:
 *   data-hx="grow-x"  data-hx-to="1.52"                 bar extends (scaleX)
 *   data-hx="count"   data-hx-from="22" data-hx-to="34"  integer counter (--n)
 *   data-hx="wave"    data-hx-i="3"                      bar rises and falls (loop)
 *   data-hx="glitch"  data-hx-i="0"                      pipe snaps into line, slips out (loop)
 */

const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";
const EASE_IN_OUT = "cubic-bezier(0.77, 0, 0.175, 1)";
const RETURN_MS = 450;

const live = new WeakMap<HTMLElement, Animation[]>();

const transformNow = (el: HTMLElement) => getComputedStyle(el).transform || "none";
const countNow = (el: HTMLElement) => parseInt(getComputedStyle(el).getPropertyValue("--n"), 10) || 0;
const num = (value: string | undefined, fallback = 0) => (value === undefined ? fallback : Number(value));

function cancel(el: HTMLElement) {
  live.get(el)?.forEach((a) => a.cancel());
  live.delete(el);
}

/* Deterministic, uneven amplitudes so the chart looks like data, not a metronome */
const WAVE = [0.55, 1.14, 0.78, 1.06, 0.62, 0.94, 1.1, 0.7];

function start(el: HTMLElement) {
  const kind = el.dataset.hx;
  const i = num(el.dataset.hxI);
  let anims: Animation[] = [];

  if (kind === "grow-x") {
    const from = transformNow(el);
    cancel(el);
    anims = [
      el.animate([{ transform: from }, { transform: `scaleX(${num(el.dataset.hxTo, 1)})` }], {
        duration: 1400,
        easing: EASE_OUT,
        fill: "forwards",
      }),
    ];
  } else if (kind === "count") {
    const from = countNow(el);
    cancel(el);
    anims = [
      el.animate([{ "--n": from }, { "--n": num(el.dataset.hxTo) }] as Keyframe[], {
        duration: 1400,
        easing: EASE_OUT,
        fill: "forwards",
      }),
    ];
  } else if (kind === "wave") {
    cancel(el);
    const a = WAVE[i % WAVE.length];
    const b = WAVE[(i * 3 + 5) % WAVE.length];
    anims = [
      el.animate(
        [{ transform: "scaleY(1)" }, { transform: `scaleY(${a})` }, { transform: `scaleY(${b})` }, { transform: "scaleY(1)" }],
        { duration: 1500 + (i % 3) * 220, delay: i * 45, iterations: Infinity, easing: "ease-in-out" },
      ),
    ];
  } else if (kind === "glitch") {
    cancel(el);
    anims = [
      el.animate(
        [
          { transform: "translateX(0px)", offset: 0, easing: EASE_IN_OUT },
          { transform: "translateX(-8px)", offset: 0.16 },
          { transform: "translateX(-8px)", offset: 0.32 },
          { transform: "translateX(-2px)", offset: 0.35 },
          { transform: "translateX(-7px)", offset: 0.38 },
          { transform: "translateX(0px)", offset: 0.44 },
          { transform: "translateX(0px)", offset: 1 },
        ],
        { duration: 1800, delay: i * 140, iterations: Infinity },
      ),
    ];
  }

  if (anims.length) live.set(el, anims);
}

function stop(el: HTMLElement) {
  if (!live.has(el)) return;
  const kind = el.dataset.hx;

  let back: Animation;
  if (kind === "count") {
    const from = countNow(el);
    cancel(el);
    back = el.animate([{ "--n": from }, { "--n": num(el.dataset.hxFrom) }] as Keyframe[], {
      duration: RETURN_MS,
      easing: EASE_OUT,
    });
  } else {
    const from = transformNow(el);
    cancel(el);
    back = el.animate([{ transform: from }, { transform: "none" }], { duration: RETURN_MS, easing: EASE_OUT });
  }
  // When it lands, the element's own (design) value takes over again.
  live.set(el, [back]);
  back.finished.then(() => live.get(el)?.[0] === back && live.delete(el)).catch(() => {});
}

/* ------------------------------------------------------------- wiring */

type CardState = { hovered: boolean; token: number };
const cards = new WeakMap<HTMLElement, CardState>();

const isEntrance = (a: Animation): a is CSSAnimation =>
  a instanceof CSSAnimation && a.effect?.getComputedTiming().iterations !== Infinity;

/** Resolves once the card's one-time entrance has finished playing. */
function entranceDone(card: HTMLElement) {
  const running = card
    .getAnimations({ subtree: true })
    .filter(isEntrance)
    .filter((a) => a.playState === "running");
  return Promise.all(running.map((a) => a.finished.catch(() => undefined)));
}

async function enter(card: HTMLElement) {
  if (!card.querySelector("[data-shown]")) return; // entrance hasn't played yet
  const state = cards.get(card) ?? { hovered: false, token: 0 };
  cards.set(card, state);
  state.hovered = true;
  const token = ++state.token;

  await entranceDone(card);
  if (!state.hovered || state.token !== token) return;
  card.querySelectorAll<HTMLElement>("[data-hx]").forEach(start);
}

function leave(card: HTMLElement) {
  const state = cards.get(card);
  if (state) {
    state.hovered = false;
    state.token++;
  }
  card.querySelectorAll<HTMLElement>("[data-hx]").forEach(stop);
}

/** Wires hover effects for every [data-hover-card]. Returns a cleanup. */
export function bindHoverEffects() {
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  const cardFor = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || !canHover.matches || reduced.matches) return null;
    const card = (event.target as Element | null)?.closest<HTMLElement>("[data-hover-card]");
    if (!card || card.contains(event.relatedTarget as Node | null)) return null;
    return card;
  };

  const onOver = (event: PointerEvent) => {
    const card = cardFor(event);
    if (card) void enter(card);
  };
  const onOut = (event: PointerEvent) => {
    const card = cardFor(event);
    if (card) leave(card);
  };

  document.addEventListener("pointerover", onOver, { passive: true });
  document.addEventListener("pointerout", onOut, { passive: true });
  return () => {
    document.removeEventListener("pointerover", onOver);
    document.removeEventListener("pointerout", onOut);
  };
}
