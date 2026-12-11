import { StoryLink } from "@/components/story-link";
import { Morph } from "@/components/page-transition";
import { PassArrow } from "@/components/icons";
import type { System } from "@/content/profile";

/** Systems as one ruled list inside a panel. Each row opens its chapter. */
export function SystemList({ items }: { items: System[] }) {
  return (
    <ul className="panel divide-y divide-line overflow-clip">
      {items.map((s) => (
        <li key={s.slug} data-reveal>
          <StoryLink
            href={`/engineer/${s.slug}`}
            data-light
            // Full prefetch: the chapter (cached per slug) arrives in the same commit as the
            // navigation, so its name can morph from this row into the page heading.
            prefetch
            className="group grid gap-x-8 gap-y-1 p-5 transition-colors hover:bg-surface-2 md:grid-cols-[14rem_minmax(0,1fr)_auto] md:items-center md:px-6"
          >
            <span>
              <span className="nudge block font-semibold tracking-[-0.01em]">
                <Morph name={`system-${s.slug}`}>
                  <span className="inline-block">{s.name}</span>
                </Morph>
              </span>
              <span className="t-meta block">{s.kind}</span>
            </span>
            <span className="text-[0.9375rem] text-ink-2">{s.line}</span>
            <span className="mt-2 flex items-center gap-4 md:mt-0 md:justify-end">
              {s.figure && <span className="t-num text-sm font-medium">{s.figure}</span>}
              <PassArrow className="ml-auto size-4 text-ink-3 group-hover:text-ink md:ml-0" />
            </span>
          </StoryLink>
        </li>
      ))}
    </ul>
  );
}
