import { StoryLink } from "@/components/story-link";
import { Morph } from "@/components/page-transition";
import type { CSSProperties } from "react";
import { PassArrow } from "@/components/icons";
import { ScrollWords } from "@/components/scroll-text";
import { parts } from "@/content/profile";

/** The whole story at a glance: four parts, everything in each one named. */
export function PartsGrid() {
  return (
    <section aria-labelledby="parts-title" className="wrap pb-16 md:pb-24">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <h2 id="parts-title" className="t-h2">
          <ScrollWords text="The story, in four parts" />
        </h2>
        <p data-reveal className="t-meta" style={{ "--i": 2 } as CSSProperties}>Every company, system, paper and role.</p>
      </div>

      <ul className="mt-6 grid gap-px overflow-clip rounded-[18px] border border-line bg-line md:mt-8 md:grid-cols-2">
        {parts.map((p, i) => (
          <li key={p.id} className="bg-surface">
            <StoryLink
              href={p.href}
              data-light
              data-reveal
              style={{ "--i": i % 2 } as CSSProperties}
              className="group flex h-full flex-col p-6 transition-colors hover:bg-surface-2 focus-visible:-outline-offset-2 md:min-h-[19rem] md:p-8"
            >
              <span className="flex items-center justify-between">
                <span className="t-meta t-num">Part {p.n}</span>
                <PassArrow className="size-4 text-ink-3 group-hover:text-ink" />
              </span>
              <h3 className="t-h2 mt-5 md:mt-8">
                <Morph name={`part-${p.id}`}>
                  <span className="inline-block">{p.title}</span>
                </Morph>
              </h3>
              <p className="mt-2 max-w-[28rem] text-ink-2">{p.lead}</p>
              <span className="mt-6 block md:mt-auto md:pt-8">
                <span className="t-num block text-sm font-semibold">{p.figure}</span>
                <span className="mt-2.5 flex flex-wrap gap-1.5">
                  {p.items.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </span>
              </span>
            </StoryLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
