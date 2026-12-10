"use client";

import { useEffect } from "react";

/**
 * A soft light that follows the pointer across any `[data-light]` surface (globals.css).
 * One passive listener for the whole page, at most one style write per frame, and only for a
 * mouse or trackpad: touch screens have no hover to answer.
 */
export function PointerLight() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let frame = 0;
    let last: PointerEvent | null = null;

    const paint = () => {
      frame = 0;
      const target = last?.target;
      const el = target instanceof Element ? target.closest<HTMLElement>("[data-light]") : null;
      if (!el || !last) return;
      const box = el.getBoundingClientRect();
      el.style.setProperty("--lx", `${last.clientX - box.left}px`);
      el.style.setProperty("--ly", `${last.clientY - box.top}px`);
    };
    const move = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(paint);
    };

    addEventListener("pointermove", move, { passive: true });
    return () => {
      removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
