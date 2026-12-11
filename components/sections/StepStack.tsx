"use client";

import { useEffect, useRef, type ReactNode } from "react";
import s from "./HowItWorks.module.css";

/** Desktop: pinned by CSS alone. Must match the query in HowItWorks.module.css. */
const DESKTOP_QUERY = "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";
/** Phones and tablets: pinned only once this script has checked a card fits on screen. */
const NARROW_QUERY = "(max-width: 1023px) and (prefers-reduced-motion: no-preference)";

/* From the pinned frames: each card behind the front one rises 16px and
   loses 48px of its 1280px width (1280 → 1232 → 1184). */
const REST_OFFSET = 32;
const STEP_RISE = 16;
const STEP_SHRINK = 48 / 1280;
/** Least room kept above and below a pinned stack on small screens. */
const EDGE = 12;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Scroll-linked stacking for the "How it works" cards. Slots are sticky in
 * CSS, so the incoming card's motion is native scroll; this only sets the
 * transform and copy opacity of the cards being covered. Transforms are
 * written straight to each card (no inherited CSS variables) once per frame.
 *
 * Below 1024px the cards stack copy-over-illustration and vary in height, so
 * the stack turns on only when the tallest card (plus the 32px the covered
 * cards peek out) fits the small viewport height. All cards are then given
 * that height so the covered ones never show below the front one.
 */
export function StepStack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const slots = Array.from(root.querySelectorAll<HTMLElement>("[data-step-slot]"));
    const cards = slots.map((slot) => slot.querySelector<HTMLElement>("[data-step-card]"));
    const copies = slots.map((slot) => slot.querySelector<HTMLElement>("[data-step-copy]"));
    if (slots.length < 2 || cards.some((c) => !c) || copies.some((c) => !c)) return;

    const desktop = window.matchMedia(DESKTOP_QUERY);
    const narrow = window.matchMedia(NARROW_QUERY);

    // 100svh in px: steady while mobile toolbars show and hide
    const probe = document.createElement("div");
    probe.style.cssText = "position:fixed;top:0;left:0;width:0;height:100svh;visibility:hidden;pointer-events:none";
    document.body.appendChild(probe);

    const written: string[] = [];
    let frame = 0;
    let pin = 0;
    let travel = 480;
    let inView = false;
    let active = false;
    let fittedFor = ""; // width × svh the narrow stack was last fitted for

    const unfit = () => {
      root.removeAttribute("data-stack");
      root.style.removeProperty("--stack-card");
      root.style.removeProperty("--stack-top");
      fittedFor = "";
    };

    /** Narrow screens: pin only if the tallest card fits. Re-fits on width or svh change only. */
    const fitNarrow = () => {
      const svh = probe.offsetHeight;
      const key = `${window.innerWidth}x${svh}`;
      if (key === fittedFor) return root.hasAttribute("data-stack");
      fittedFor = key;

      root.style.removeProperty("--stack-card");
      const tallest = Math.max(...cards.map((card) => card!.offsetHeight));
      const stack = tallest + REST_OFFSET;
      if (stack + EDGE * 2 > svh) {
        root.removeAttribute("data-stack");
        root.style.removeProperty("--stack-top");
        return false;
      }
      root.style.setProperty("--stack-card", `${tallest}px`);
      root.style.setProperty("--stack-top", `${Math.max(EDGE, Math.round((svh - stack) / 2))}px`);
      root.setAttribute("data-stack", "");
      return true;
    };

    const measure = () => {
      pin = parseFloat(getComputedStyle(slots[0]).top) || 0;
      travel = cards[0]!.offsetHeight || 480;
    };

    const render = () => {
      frame = 0;
      // 0 → 1 as each card slides the last `travel` px into its resting place
      const arrived = slots.map((slot, i) =>
        i === 0 ? 1 : clamp01(1 - (slot.getBoundingClientRect().top - pin) / travel),
      );

      for (let i = 0; i < slots.length; i++) {
        let depth = 0;
        for (let j = i + 1; j < slots.length; j++) depth += arrived[j];

        const transform = `translate3d(0, ${(REST_OFFSET - STEP_RISE * depth).toFixed(2)}px, 0) scale(${(
          1 - STEP_SHRINK * depth
        ).toFixed(4)})`;
        if (written[i] === transform) continue;

        written[i] = transform;
        cards[i]!.style.transform = transform;
        copies[i]!.style.opacity = (1 - Math.min(1, depth)).toFixed(3);
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    const reset = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      written.length = 0;
      cards.forEach((card) => card!.style.removeProperty("transform"));
      copies.forEach((copy) => copy!.style.removeProperty("opacity"));
    };

    const sync = () => {
      if (desktop.matches) {
        unfit();
        active = true;
      } else if (narrow.matches) {
        active = fitNarrow();
      } else {
        unfit();
        active = false;
      }

      if (active) {
        measure();
        written.length = 0;
        schedule();
      } else {
        reset();
      }
    };

    const onScroll = () => {
      if (inView && active) schedule();
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView && active) schedule();
    });

    sync();
    observer.observe(root);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", sync);
    desktop.addEventListener("change", sync);
    narrow.addEventListener("change", sync);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", sync);
      desktop.removeEventListener("change", sync);
      narrow.removeEventListener("change", sync);
      reset();
      unfit();
      probe.remove();
    };
  }, []);

  return (
    <div ref={ref} className={s.track} role="list">
      {children}
      <div className={s.hold} aria-hidden="true" />
    </div>
  );
}
