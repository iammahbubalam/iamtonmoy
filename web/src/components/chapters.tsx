import type { CSSProperties } from "react";
import { StoryLink } from "@/components/story-link";
import { Morph } from "@/components/page-transition";
import { PassArrow } from "@/components/icons";
import { SectionHead } from "@/components/section-head";
import { ChapterArt } from "@/components/chapter-art";
import { parts } from "@/content/profile";

/**
 * The story as four chapters. Each is one card with a drawing of its own; on a tall enough screen
 * they stack, each new card sliding over the one before as you scroll (globals.css .chapter).
 */
export function Chapters() {
  return (
    <section aria-labelledby="parts-title" className="wrap pb-16 md:pb-24">
      <SectionHead id="parts-title" title="The story, in four parts" meta="Every company, system, paper and role." />

      <ol className="chapters mt-6 md:mt-8">
        {parts.map((p, i) => (
          <li key={p.id} className="chapter" style={{ "--k": i } as CSSProperties}>
            <article
              data-light
              className="chapter-card group relative grid gap-6 rounded-[28px] bg-surface p-5 md:grid-cols-12 md:gap-10 md:p-8 lg:p-10"
            >
              <div className="flex flex-col md:col-span-6">
                <span className="t-meta t-num flex items-center justify-between">
                  Part {p.n}
                  <span className="chapter-go" aria-hidden="true">
                    <PassArrow className="size-[1.125rem]" />
                  </span>
                </span>
                <h3 className="t-h1 mt-4 md:mt-8">
                  <StoryLink href={p.href} className="chapter-link">
                    <Morph name={`part-${p.id}`}>
                      <span className="inline-block">{p.title}</span>
                    </Morph>
                  </StoryLink>
                </h3>
                <p className="mt-3 max-w-[28rem] text-ink-2">{p.lead}</p>
                <span className="mt-6 flex flex-wrap gap-1.5 md:mt-auto md:pt-8">
                  {p.items.map((item, k) => (
                    <span key={item} className="tag" style={{ "--i": k } as CSSProperties}>
                      {item}
                    </span>
                  ))}
                </span>
              </div>
              <div className="md:col-span-6">
                <ChapterArt id={p.id} />
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
