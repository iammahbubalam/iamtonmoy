import { Fragment, type CSSProperties } from "react";

function split(text: string, className: string, mask?: string) {
  const words = text.split(" ");
  return words.map((w, i) => {
    const word = (
      <span className={className} style={{ "--i": i } as CSSProperties}>
        {w}
      </span>
    );
    return (
      <Fragment key={i}>
        {mask ? <span className={mask}>{word}</span> : word}
        {i < words.length - 1 ? " " : null}
      </Fragment>
    );
  });
}

/**
 * A title whose words rise from behind their own baseline as it scrolls into view, one after
 * another, tied to the scroll (globals.css .sw-word). Browsers without scroll timelines show it still.
 */
export function ScrollWords({ text }: { text: string }) {
  return split(text, "sw-word", "sw-mask");
}

/** Text that lights up word by word as it passes the reading line (globals.css .ra-word). */
export function ReadAlong({ text }: { text: string }) {
  return split(text, "ra-word");
}
