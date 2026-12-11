"use client";

import { useState } from "react";
import { cx, delay } from "@/lib/style";
import s from "./Faq.module.css";

type Item = { q: string; a: string };

/**
 * Accordion. Every answer is in the HTML; closed panels collapse to zero
 * height and leave the accessibility tree. Several can be open at once,
 * and the first starts open.
 */
export function FaqList({ items }: { items: readonly Item[] }) {
  const [open, setOpen] = useState<ReadonlySet<number>>(() => new Set([0]));

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className={s.list}>
      {items.map((item, i) => {
        const isOpen = open.has(i);
        return (
          <div key={item.q} className={cx(s.item, isOpen && s.open)}>
            <div data-reveal style={delay(i * 50)}>
              <h3>
                <button
                  type="button"
                  id={`faq-q-${i}`}
                  className={s.question}
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${i}`}
                  onClick={() => toggle(i)}
                >
                  <span>{item.q}</span>
                  <span className={s.toggle} aria-hidden="true" />
                </button>
              </h3>
              <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className={s.panel}>
                <div>
                  <p className={s.answer}>{item.a}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
