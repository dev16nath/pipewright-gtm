"use client";

import { useEffect } from "react";
import { bindHoverEffects } from "./hoverEffects";
import { bindNavGlide } from "./navGlide";
import { bindFooterLight } from "./footerLight";

/**
 * Page-wide motion wiring. Entrances and loops live in CSS.
 *
 * [data-reveal] / [data-trigger]  get [data-shown] the first time they are seen
 * [data-loop]                     gets [data-inview] while on screen (loops pause off screen)
 * [data-hover-card]               animates its [data-hx] data on hover (see hoverEffects.ts)
 * [data-glide]                    nav hover highlight that glides between items (see navGlide.ts)
 * [data-spot]                     footer wordmark light that follows the pointer (see footerLight.ts)
 */
export function RevealObserver() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];

    /* ---------- one-shot reveals */
    const targets = document.querySelectorAll<HTMLElement>(
      "[data-reveal]:not([data-shown]), [data-trigger]:not([data-shown])",
    );
    if ("IntersectionObserver" in window) {
      const reveal = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.setAttribute("data-shown", "");
            reveal.unobserve(entry.target);
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0 },
      );
      targets.forEach((el) => reveal.observe(el));
      cleanups.push(() => reveal.disconnect());

      /* ---------- loops run only while visible */
      const loop = new IntersectionObserver((entries) => {
        for (const entry of entries) entry.target.toggleAttribute("data-inview", entry.isIntersecting);
      });
      document.querySelectorAll("[data-loop]").forEach((el) => loop.observe(el));
      cleanups.push(() => loop.disconnect());
    } else {
      targets.forEach((el) => el.setAttribute("data-shown", ""));
      document.querySelectorAll("[data-loop]").forEach((el) => el.setAttribute("data-inview", ""));
    }

    /* ---------- hover: live data inside illustration cards (mouse only) */
    cleanups.push(bindHoverEffects());

    /* ---------- nav: one hover highlight glides between items (mouse only) */
    cleanups.push(bindNavGlide());

    /* ---------- footer: mint light follows the pointer through the wordmark (mouse only) */
    cleanups.push(bindFooterLight());

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
