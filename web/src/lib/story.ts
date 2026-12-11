/**
 * Where a page sits in the story: home, the four parts in order, then the brief. A system chapter
 * sits inside Part II. Navigation that moves later in the story slides content one way; moving
 * earlier slides it the other way. No dependencies: scripts/check-motion.mjs imports this file.
 */

type Direction = "nav-forward" | "nav-back";

function place(href: string): number | null {
  const path = href.split(/[?#]/)[0].replace(/(.)\/$/, "$1");
  if (path === "/") return 0;
  if (path === "/founder") return 1;
  if (path === "/engineer") return 2;
  if (path.startsWith("/engineer/")) return 2.5;
  if (path === "/researcher") return 3;
  if (path === "/person") return 4;
  if (path === "/contact") return 5;
  return null;
}

/**
 * The transition type for going from one page to another: forward, back, or none (same place or
 * unknown). A link into the middle of a page (#section) has none either: the next page is covered
 * from the top of the screen, and that link lands further down, so it arrives by a plain fade.
 */
export function travel(from: string, to: string): Direction[] {
  if (to.includes("#")) return [];
  const a = place(from);
  const b = place(to);
  if (a === null || b === null || a === b) return [];
  return [b > a ? "nav-forward" : "nav-back"];
}
