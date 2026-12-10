import { StoryLink } from "@/components/story-link";
import { Morph } from "@/components/page-transition";
import { PassArrow } from "@/components/icons";
import { systems } from "@/content/profile";

/** Previous and next system, in the order Part II lists them. */
export function Pager({ slug }: { slug: string }) {
  const i = systems.findIndex((s) => s.slug === slug);
  const prev = systems[(i - 1 + systems.length) % systems.length];
  const next = systems[(i + 1) % systems.length];
  return (
    <nav aria-label="More systems" className="wrap grid grid-cols-2 gap-3 pb-16 md:pb-24">
      <StoryLink
        href={`/engineer/${prev.slug}`}
        direction="nav-back"
        prefetch
        data-light
        className="panel group flex items-center gap-3 p-4 hover:border-line-2 md:gap-4 md:p-5"
      >
        <PassArrow to="left" className="size-4 text-ink-3" />
        <span>
          <span className="t-meta block">Previous</span>
          <span className="block font-semibold">
            <Morph name={`system-${prev.slug}`}>
              <span className="inline-block">{prev.name}</span>
            </Morph>
          </span>
        </span>
      </StoryLink>
      <StoryLink
        href={`/engineer/${next.slug}`}
        direction="nav-forward"
        prefetch
        data-light
        className="panel group flex items-center justify-end gap-3 p-4 text-right hover:border-line-2 md:gap-4 md:p-5"
      >
        <span>
          <span className="t-meta block">Next</span>
          <span className="block font-semibold">
            <Morph name={`system-${next.slug}`}>
              <span className="inline-block">{next.name}</span>
            </Morph>
          </span>
        </span>
        <PassArrow className="size-4 text-ink-3" />
      </StoryLink>
    </nav>
  );
}
