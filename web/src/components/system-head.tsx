import { StoryLink } from "@/components/story-link";
import { Morph } from "@/components/page-transition";
import { RevealWords, after } from "@/components/reveal-words";
import { PassArrow } from "@/components/icons";
import type { System } from "@/content/profile";

/** Opens a system chapter: back link, name, one line, and three numbers. */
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
      <ul style={after(words, 90)} className="intro-rise mt-8 grid gap-px overflow-hidden rounded-[14px] border border-line bg-line sm:grid-cols-3">
        {s.metrics.map((m) => (
          <li key={m} className="bg-surface px-5 py-4 text-[0.9375rem] font-medium">
            {m}
          </li>
        ))}
      </ul>
    </header>
  );
}
