import type { CSSProperties } from "react";
import { StoryLink } from "@/components/story-link";
import { ScrollWords } from "@/components/scroll-text";
import { Roll } from "@/components/roll";
import { site } from "@/content/profile";

/*
 * Signal lines routed across the band, converging on the way to the buttons. They draw in as the
 * band scrolls up (globals.css .trace), then traffic runs along them.
 */
const traces = [
  { d: "M150,0 V122 Q150,136 164,136 H560", dur: 4.2 },
  { d: "M210,0 V110 Q210,124 224,124 H560", dur: 3.6 },
  { d: "M270,0 V44 Q270,58 284,58 H300 Q314,58 314,72 V98 Q314,112 328,112 H560", dur: 3.2 },
  { d: "M372,0 V86 Q372,100 386,100 H560", dur: 2.6 },
];

function Traces() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 560 200"
      className="pointer-events-none absolute right-0 top-0 -z-10 hidden w-[35rem] md:block"
    >
      {traces.map((t, i) => (
        <path
          key={t.d}
          d={t.d}
          pathLength={1}
          className="trace fill-none"
          style={{ "--i": i } as CSSProperties}
        />
      ))}
      {traces.map((t, i) =>
        [0, 1, 2].map((k) => (
          <circle key={`${i}-${k}`} r={[2.5, 1.9, 1.3][k]} opacity={[1, 0.45, 0.2][k]} className="trace-packet">
            <animateMotion dur={`${t.dur}s`} begin={`${i * 0.7 - k * 0.08}s`} repeatCount="indefinite" path={t.d} />
          </circle>
        )),
      )}
    </svg>
  );
}

export function Cta({ title = "Have a system that has to work?" }: { title?: string }) {
  return (
    <section aria-labelledby="cta-title" className="wrap pb-16 md:pb-24">
      <div
        data-light="bright"
        className="cta-band relative isolate grid gap-8 overflow-clip rounded-[22px] bg-brand-deep px-6 py-10 text-white dark:ring-1 dark:ring-white/8 dark:ring-inset md:grid-cols-12 md:items-end md:px-12 md:py-14"
      >
        <Traces />
        <div className="md:col-span-7">
          <h2 id="cta-title" className="t-h1">
            <ScrollWords text={title} />
          </h2>
          <p data-reveal className="mt-4 max-w-[26rem] text-white/70" style={{ "--i": 2 } as CSSProperties}>
            Send a brief. I reply myself, with an honest read on scope and fit.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
          <StoryLink href="/contact" data-magnetic className="btn bg-white text-brand-deep hover:bg-white/90">
            <Roll>Start a project</Roll>
          </StoryLink>
          <a
            href={`mailto:${site.email}`}
            data-magnetic
            className="btn text-white ring-1 ring-white/25 ring-inset hover:ring-white/70"
          >
            <Roll>Email me</Roll>
          </a>
        </div>
      </div>
    </section>
  );
}
