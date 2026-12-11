"use client";

import { ArrowUp } from "@/components/icons";
import { prefersReducedMotion } from "@/lib/motion";

/** Takes you back to the top of the page; the arrow lifts on hover (globals.css .to-top). */
export function BackToTop() {
  return (
    <button
      type="button"
      className="to-top hit group"
      onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" })}
    >
      Back to top
      <span className="to-top-arrow" aria-hidden="true">
        <ArrowUp className="size-4" />
      </span>
    </button>
  );
}
