/**
 * Motion values for script-driven animation (Web Animations API). The CSS tokens in globals.css
 * are the source; these mirror them, and scripts/check-motion.mjs fails if they drift apart.
 */

export const ease = {
  /** Arrivals: things settling into place. Same curve as --ease-arrive. */
  arrive: "cubic-bezier(0.16, 1, 0.3, 1)",
} as const;

export const dur = {
  /** Same as --dur-page. */
  page: 480,
  /** Same as --dur-hover. */
  hover: 200,
} as const;

export function prefersReducedMotion(): boolean {
  return matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Inlined in <head>. Marks the document as just loaded, so the first-load reveal plays on a real
 * page load and not when the same page is reached by in-site navigation. The mark is lifted after
 * the longest reveal has finished.
 */
export const introScript = `(function(){var d=document.documentElement;d.dataset.intro="";setTimeout(function(){delete d.dataset.intro},2400)})()`;
