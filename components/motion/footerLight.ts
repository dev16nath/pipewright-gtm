/**
 * Footer wordmark light. A mint glow, masked to the letters, follows the
 * pointer across [data-spot]. Mouse only: touch has no hover to follow.
 *
 * Each pointermove writes one transform; the glow's CSS transition does
 * the trailing, so there is no animation loop. On entry the glow jumps
 * under the pointer first, so it never slides in from its last position.
 */
export function bindFooterLight(): () => void {
  const word = document.querySelector<HTMLElement>("[data-spot]");
  const glow = word?.querySelector<HTMLElement>("[data-spot-glow]");
  if (!word || !glow) return () => {};

  const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  let lit = false;

  const place = (e: PointerEvent) => {
    const box = word.getBoundingClientRect();
    const half = glow.offsetWidth / 2;
    glow.style.transform = `translate3d(${e.clientX - box.left - half}px, ${e.clientY - box.top - half}px, 0)`;
  };

  const onEnter = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || !fine.matches) return;
    glow.style.transition = "none";
    place(e);
    void glow.offsetWidth; // commit the jump before the transition comes back
    glow.style.transition = "";
    word.setAttribute("data-lit", "");
    lit = true;
  };

  const onMove = (e: PointerEvent) => {
    if (lit && e.pointerType === "mouse") place(e);
  };

  const onLeave = () => {
    word.removeAttribute("data-lit");
    lit = false;
  };

  word.addEventListener("pointerenter", onEnter);
  word.addEventListener("pointermove", onMove);
  word.addEventListener("pointerleave", onLeave);
  return () => {
    word.removeEventListener("pointerenter", onEnter);
    word.removeEventListener("pointermove", onMove);
    word.removeEventListener("pointerleave", onLeave);
  };
}
