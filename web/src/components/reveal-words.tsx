import { Fragment, type CSSProperties } from "react";

/**
 * A heading's words, each in its own mask, for the first-load reveal (globals.css .intro-word).
 * `from` offsets the stagger when another line of words comes before this one.
 */
export function RevealWords({ text, from = 0 }: { text: string; from?: number }) {
  const words = text.split(" ");
  return words.map((w, i) => (
    <Fragment key={i}>
      <span className="intro-mask">
        <span className="intro-word" style={{ "--i": i + from } as CSSProperties}>
          {w}
        </span>
      </span>
      {i < words.length - 1 ? " " : null}
    </Fragment>
  ));
}

/** Delay, in ms, for a block that follows a heading of `words` words into place. */
export function after(words: number, extra = 0): CSSProperties {
  return { "--delay": `${80 + words * 70 + 120 + extra}ms` } as CSSProperties;
}
