import { StoryLink } from "@/components/story-link";
import { Morph } from "@/components/page-transition";
import { PassArrow } from "@/components/icons";
import { Cta } from "@/components/cta";
import { nextPart, type PartId } from "@/content/profile";

/** The end of a part: turn the page. After the last part, the story ends at a brief. */
export function NextPart({ after }: { after: PartId }) {
  const next = nextPart(after);
  if (!next) return <Cta />;

  return (
    <nav aria-label="Next part" className="wrap pb-16 md:pb-24">
      <StoryLink
        href={next.href}
        data-light
        className="panel group flex items-center justify-between gap-6 p-6 transition-colors hover:border-line-2 md:p-8"
      >
        <span>
          <span className="t-meta t-num block">Next, part {next.n}</span>
          <span className="t-h2 mt-1 block">
            <Morph name={`part-${next.id}`}>
              <span className="inline-block">{next.title}</span>
            </Morph>
          </span>
          <span className="mt-1 block text-ink-2">{next.lead}</span>
        </span>
        <span className="grid size-11 flex-none place-items-center rounded-full bg-ink text-bg">
          <PassArrow />
        </span>
      </StoryLink>
    </nav>
  );
}
