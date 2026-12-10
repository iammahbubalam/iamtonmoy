"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Momentum for wheel and trackpad scrolling. Lenis writes the real scroll position every frame,
 * so the CSS scroll timelines in globals.css follow it. Touch keeps the device's own scrolling,
 * anchor jumps stay native (the skip link must still move focus), nested scroll boxes scroll
 * natively, and reduced motion turns it off entirely, following the setting if it changes.
 */
export function SmoothScroll() {
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | undefined;

    const sync = () => {
      if (prefersReducedMotion()) {
        lenis?.destroy();
        lenis = undefined;
      } else {
        lenis ??= new Lenis({ autoRaf: true, allowNestedScroll: true, stopInertiaOnNavigate: true });
      }
    };

    sync();
    query.addEventListener("change", sync);
    return () => {
      query.removeEventListener("change", sync);
      lenis?.destroy();
    };
  }, []);

  return null;
}
