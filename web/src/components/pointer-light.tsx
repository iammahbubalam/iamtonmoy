"use client";

import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/** How far a magnetic control leans towards the pointer, in px, at its edge. */
const PULL = { x: 6, y: 4 };

/**
 * Pointer answers for a mouse or trackpad (globals.css), from one passive listener for the whole
 * page and at most one style write per frame:
 * - a soft light, and a light on the edge, follow the pointer across any `[data-light]` surface,
 *   which also gets the pointer's place across it (--nx, --ny) for layers that drift against it;
 * - a `[data-magnetic]` control leans a few pixels towards the pointer, and settles back when it
 *   leaves. Off for reduced motion;
 * - a `[data-tilt]` card is told where the pointer is across it (--tx, --ty, -1 to 1) and the CSS
 *   turns it in perspective; it lies flat again when the pointer goes. Off for reduced motion.
 * Touch screens have no hover to answer, so nothing runs there.
 */
export function PointerLight() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const still = prefersReducedMotion();
    let frame = 0;
    let last: PointerEvent | null = null;
    let pulled: HTMLElement | null = null;
    let leaning: HTMLElement | null = null;
    let tilted: HTMLElement | null = null;

    const release = () => {
      if (pulled) pulled.style.translate = "";
      pulled = null;
      settle();
    };
    const lieFlat = () => {
      tilted?.style.removeProperty("--tx");
      tilted?.style.removeProperty("--ty");
      tilted = null;
    };
    // A surface the pointer has left lets its drifting layers come back to rest.
    const settle = () => {
      leaning?.style.removeProperty("--nx");
      leaning?.style.removeProperty("--ny");
      leaning = null;
    };

    const paint = () => {
      frame = 0;
      if (!last) return;
      const target = last.target instanceof Element ? last.target : null;

      const lit = target?.closest<HTMLElement>("[data-light]") ?? null;
      if (lit !== leaning) settle();
      if (lit) {
        const box = lit.getBoundingClientRect();
        lit.style.setProperty("--lx", `${last.clientX - box.left}px`);
        lit.style.setProperty("--ly", `${last.clientY - box.top}px`);
        // Where the pointer is across the surface, -1 to 1, for layers that drift against it.
        lit.style.setProperty("--nx", (((last.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
        lit.style.setProperty("--ny", (((last.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
        leaning = lit;
      }

      const tilt = still ? null : (target?.closest<HTMLElement>("[data-tilt]") ?? null);
      if (tilt !== tilted) lieFlat();
      if (tilt) {
        const box = tilt.getBoundingClientRect();
        tilt.style.setProperty("--tx", (((last.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
        tilt.style.setProperty("--ty", (((last.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
        tilted = tilt;
      }

      const magnet = still ? null : (target?.closest<HTMLElement>("[data-magnetic]") ?? null);
      if (magnet !== pulled) release();
      if (!magnet) return;
      pulled = magnet;
      // The box already includes the current lean; measure from where the control rests.
      const [tx = 0, ty = 0] = (magnet.style.translate || "0 0").split(" ").map(parseFloat);
      const box = magnet.getBoundingClientRect();
      const dx = (last.clientX - (box.left - tx + box.width / 2)) / (box.width / 2);
      const dy = (last.clientY - (box.top - ty + box.height / 2)) / (box.height / 2);
      const clamp = (v: number) => Math.max(-1, Math.min(1, v));
      magnet.style.translate = `${(clamp(dx) * PULL.x).toFixed(2)}px ${(clamp(dy) * PULL.y).toFixed(2)}px`;
    };

    const move = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    // Leaving the window: let go of whatever was leaning.
    const out = (e: PointerEvent) => {
      if (e.relatedTarget) return;
      release();
      lieFlat();
    };

    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerout", out, { passive: true });
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerout", out);
      cancelAnimationFrame(frame);
      release();
      lieFlat();
    };
  }, []);
  return null;
}
