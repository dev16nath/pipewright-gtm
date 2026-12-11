"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Where on screen the "progress line" sits, as a share of viewport height. */
const LINE = 0.6;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/** Offset of `el` inside `root`, ignoring transforms (reveal motion can't skew it). */
function offsetWithin(el: HTMLElement, root: HTMLElement) {
  let top = 0;
  let node: HTMLElement | null = el;
  while (node && node !== root) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
}

type OwnChecklistProps = {
  children: ReactNode;
  /** positioned wrapper (the fill is measured against it) */
  wrapClassName?: string;
  className?: string;
  fillClassName?: string;
};

/**
 * Scroll-linked checklist for "Everything we build is yours". As the list
 * scrolls past a line at 60% of the viewport, the rail fills with mint and
 * each checkpoint ticks the moment the fill reaches it; scrolling back up
 * unticks them. The latest ticked row carries the "current" highlight.
 * Without JavaScript the design state (first item done) is shown.
 */
export function OwnChecklist({ children, wrapClassName, className, fillClassName }: OwnChecklistProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const list = wrapRef.current;
    const fill = fillRef.current;
    if (!list || !fill) return;

    const items = Array.from(list.querySelectorAll<HTMLElement>("[data-own-item]"));
    const boxes = items.map((item) => item.querySelector<HTMLElement>("[data-own-box]"));
    if (items.length < 2 || boxes.some((b) => !b)) return;

    let centres: number[] = [];
    let frame = 0;
    let inView = false;
    let lastP = -1;

    const measure = () => {
      centres = boxes.map((box) => offsetWithin(box!, list) + box!.offsetHeight / 2);
      fill.style.top = `${centres[0]}px`;
      fill.style.height = `${centres[centres.length - 1] - centres[0]}px`;
      lastP = -1;
    };

    const render = () => {
      frame = 0;
      const line = window.innerHeight * LINE - list.getBoundingClientRect().top;
      const first = centres[0];
      const last = centres[centres.length - 1];
      const p = clamp01((line - first) / (last - first));

      if (p !== lastP) {
        fill.style.transform = `scaleY(${p.toFixed(4)})`;
        lastP = p;
      }

      let current = -1;
      items.forEach((item, i) => {
        const done = line >= centres[i] - 0.5;
        item.toggleAttribute("data-done", done);
        if (done) current = i;
      });
      items.forEach((item, i) => item.toggleAttribute("data-current", i === current));
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    const onScroll = () => {
      if (inView) schedule();
    };

    const onResize = () => {
      measure();
      schedule();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) schedule();
      },
      { rootMargin: "25% 0px 25% 0px" },
    );

    measure();
    render();
    observer.observe(list);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={wrapRef} className={wrapClassName}>
      <ol className={className}>{children}</ol>
      <span ref={fillRef} className={fillClassName} aria-hidden="true" />
    </div>
  );
}
