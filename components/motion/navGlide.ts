/**
 * Nav hover: one highlight ([data-glide-hl]) glides between the
 * [data-glide-item]s of a [data-glide] strip. It appears in place on the
 * first item, slides between items (gaps included), and fades out over
 * anything else in the strip or when the pointer leaves. Mouse only; the
 * highlight is sized with transform so the glide stays on the compositor.
 */
export function bindNavGlide(): () => void {
  const offs: Array<() => void> = [];

  document.querySelectorAll<HTMLElement>("[data-glide]").forEach((strip) => {
    const hl = strip.querySelector<HTMLElement>("[data-glide-hl]");
    if (!hl) return;
    let current: HTMLElement | null = null;

    const show = (item: HTMLElement) => {
      if (item === current) return;
      const box = strip.getBoundingClientRect();
      const r = item.getBoundingClientRect();
      const to = `translate3d(${r.left - box.left}px, ${r.top - box.top}px, 0) scaleX(${r.width / 100})`;
      if (!current) {
        // first item: jump into place, then fade in
        hl.style.transition = "none";
        hl.style.transform = to;
        void hl.offsetWidth;
        hl.style.transition = "";
      } else {
        hl.style.transform = to;
      }
      hl.style.opacity = "1";
      current = item;
    };

    const hide = () => {
      hl.style.opacity = "0";
      current = null;
    };

    const over = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const item = (e.target as Element).closest<HTMLElement>("[data-glide-item]");
      if (item && strip.contains(item)) show(item);
      else if (e.target !== strip) hide(); // the gaps belong to the strip itself, so crossing one keeps the glide
    };

    strip.addEventListener("pointerover", over);
    strip.addEventListener("pointerleave", hide);
    offs.push(() => {
      strip.removeEventListener("pointerover", over);
      strip.removeEventListener("pointerleave", hide);
    });
  });

  return () => offs.forEach((off) => off());
}
