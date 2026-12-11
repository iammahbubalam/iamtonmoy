import { PageTransition } from "@/components/page-transition";
import { RevealWords, after } from "@/components/reveal-words";
import { StoryLink } from "@/components/story-link";

const title = "This page is not part of the story";
const words = title.split(" ").length;

export default function NotFound() {
  return (
    <PageTransition>
      <main id="main" className="wrap pb-24 pt-16 md:pb-32 md:pt-24">
        <p className="t-meta intro-rise">404</p>
        <h1 className="t-h1 mt-2">
          <RevealWords text={title} />
        </h1>
        <p className="t-lead intro-rise mt-4 max-w-[32rem]" style={after(words)}>
          The address may have changed. Start from the beginning.
        </p>
        <StoryLink href="/" className="btn btn-primary intro-rise mt-8" style={after(words, 60)}>
          Back to the beginning
        </StoryLink>
      </main>
    </PageTransition>
  );
}
