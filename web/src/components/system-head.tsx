import { StoryLink } from "@/components/story-link";
import { Morph } from "@/components/page-transition";
import { RevealWords, after } from "@/components/reveal-words";
import { PassArrow } from "@/components/icons";
import { Odometer } from "@/components/odometer";
import type { System } from "@/content/profile";

/** Opens a system chapter: back link, name, one line, and its proof when it has one. */
export function SystemHead({ s }: { s: System }) {
  const words = s.name.split(" ").length;
  return (
    <header className="wrap pb-10 pt-8 md:pb-14 md:pt-12">
      <StoryLink href="/engineer#systems" className="group inline-flex items-center gap-1.5 text-[0.9375rem] text-ink-2 hover:text-ink">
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
      <p className="intro-rise t-lead mt-4 max-w-[38rem]" style={after(words)}>
        {s.line}
      </p>
      {s.metrics.length > 0 && (
        <dl style={after(words, 90)} className="intro-rise mt-8 flex flex-wrap gap-x-12 gap-y-5 border-t border-line pt-6">
          {s.metrics.map((m) => (
            <div key={m.label}>
              <dt className="sr-only">{m.label}</dt>
              <dd className="t-num text-3xl font-semibold tracking-[-0.025em] md:text-4xl">
                <Odometer value={m.value} now />
              </dd>
              <dd className="t-meta mt-1">{m.label}</dd>
            </div>
          ))}
        </dl>
      )}
    </header>
  );
}
