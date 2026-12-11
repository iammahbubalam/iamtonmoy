import { StoryLink } from "@/components/story-link";
import { Morph } from "@/components/page-transition";
import { RevealWords, after } from "@/components/reveal-words";
import { PassArrow } from "@/components/icons";
import { Odometer } from "@/components/odometer";
import { SystemArt } from "@/components/chapter-art";
import type { System } from "@/content/profile";

/**
 * Opens a system chapter on a stage of its own: back link, name, one line, its proof when it has
 * one, and beside them the system's job drawn (load in, work served), moving in the system scene.
 */
export function SystemHead({ s }: { s: System }) {
  const words = s.name.split(" ").length;
  return (
    <header className="wrap pb-10 pt-3 md:pb-14">
      <div
        data-scene="system"
        className="stage page-stage grid items-center gap-8 px-6 py-8 md:gap-10 md:px-10 md:py-12 lg:grid-cols-12 lg:gap-x-12 lg:px-14 lg:py-14"
      >
        <div className="lg:col-span-7">
          <StoryLink
            href="/engineer#systems"
            className="hit group inline-flex items-center gap-1.5 text-[0.9375rem] text-white/75 hover:text-white"
          >
            <PassArrow to="left" className="size-4" />
            Part II, the engineer
          </StoryLink>
          <p className="intro-rise t-meta mt-8">{s.kind}</p>
          <h1 className="t-h1 mt-2">
            <Morph name={`system-${s.slug}`}>
              <span className="inline-block">
                <RevealWords text={s.name} />
              </span>
            </Morph>
          </h1>
          <p className="intro-rise t-lead mt-4 max-w-[34rem]" style={after(words)}>
            {s.line}
          </p>
          {s.metrics.length > 0 && (
            <dl style={after(words, 90)} className="intro-rise mt-8 flex flex-wrap gap-x-12 gap-y-5 border-t border-white/15 pt-6">
              {s.metrics.map((m) => (
                <div key={m.label}>
                  <dt className="sr-only">{m.label}</dt>
                  <dd className="t-num text-3xl font-semibold tracking-[-0.025em] md:text-4xl">
                    <Odometer value={m.value} />
                  </dd>
                  <dd className="t-meta mt-1">{m.label}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <div className="intro-rise lg:col-span-5" style={after(words, 60)}>
          <SystemArt />
        </div>
      </div>
    </header>
  );
}
