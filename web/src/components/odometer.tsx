import type { CSSProperties } from "react";

/**
 * A number whose digits roll into place like an odometer (globals.css .odo). Each digit is a
 * column holding 0 to 9 in CSS content, resting on its own digit, so no digit sits in the markup:
 * the number is read from the aria-label, and copied from nowhere else. Settled on arrival.
 *
 * Rolls with the scroll as it comes into view. A number already on screen when the page arrives
 * (the top of a part or a chapter) has no scroll to wait for, so `now` rolls it once, on a clock,
 * after the page has settled.
 */
export function Odometer({ value, now = false }: { value: string; now?: boolean }) {
  const chars = [...value];
  return (
    <span role="img" aria-label={value} className={now ? "odo odo-now" : "odo"}>
      {chars.map((c, i) =>
        /\d/.test(c) ? (
          <span
            key={i}
            aria-hidden="true"
            className="odo-col"
            style={{ "--d": c, "--i": chars.slice(0, i).filter((x) => /\d/.test(x)).length } as CSSProperties}
          />
        ) : (
          <span key={i} aria-hidden="true" className="odo-sym">
            {c}
          </span>
        ),
      )}
    </span>
  );
}
