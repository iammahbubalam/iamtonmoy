import type { CSSProperties } from "react";
import { StoryLink } from "@/components/story-link";
import { Morph } from "@/components/page-transition";
import { PassArrow } from "@/components/icons";
import { Cta } from "@/components/cta";
import { nextPart, type PartId } from "@/content/profile";

/*
 * Lines from the panel's edges converging on its arrow; the vertical ones start beyond the edges,
 * so they run in from outside whatever the panel's height. They draw in as the panel arrives; while
 * the pointer is on the panel they light up and traffic runs into the arrow (globals.css .next-*).
 */
const traces = [
  { d: "M196,-120 V48 Q196,62 210,62 H340", dur: 2.4 },
  { d: "M0,70 H340", dur: 2.6 },
  { d: "M256,260 V92 Q256,78 270,78 H340", dur: 2.2 },
];

function Traces() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 140"
      preserveAspectRatio="xMaxYMid meet"
      className="next-traces pointer-events-none absolute inset-y-0 right-0 -z-10 hidden h-full w-[25rem] overflow-visible lg:block"
    >
      {traces.map((t, i) => (
        <path key={t.d} d={t.d} pathLength={1} className="next-trace" style={{ "--i": i } as CSSProperties} />
      ))}
      {traces.map((t, i) =>
        [0, 1, 2].map((k) => (
          <circle key={`${i}-${k}`} r={[2.5, 1.9, 1.3][k]} opacity={[1, 0.45, 0.2][k]} className="next-packet">
            <animateMotion dur={`${t.dur}s`} begin={`${i * 0.5 - k * 0.08}s`} repeatCount="indefinite" path={t.d} />
          </circle>
        )),
      )}
    </svg>
  );
}

/** The end of a part: turn the page. After the last part, the story ends at a brief. */
export function NextPart({ after }: { after: PartId }) {
  const next = nextPart(after);
  if (!next) return <Cta />;

  return (
    <nav aria-label="Next part" className="wrap pb-16 md:pb-24">
      <StoryLink
        href={next.href}
        data-light
        data-reveal
        className="panel next-panel group relative isolate flex items-center justify-between gap-6 overflow-clip p-6 transition-colors hover:border-line-2 md:p-8"
      >
        <Traces />
        <span>
          <span className="t-meta t-num block">Next, part {next.n}</span>
          <span className="t-h2 mt-1 block">
            <Morph name={`part-${next.id}`}>
              <span className="inline-block">{next.title}</span>
            </Morph>
          </span>
          <span className="mt-1 block max-w-[30rem] text-ink-2">{next.lead}</span>
        </span>
        <span data-magnetic className="grid size-11 flex-none place-items-center rounded-full bg-ink text-bg">
          <PassArrow />
        </span>
      </StoryLink>
    </nav>
  );
}
