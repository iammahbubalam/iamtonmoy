import { PageTransition } from "@/components/page-transition";
import { StoryLink } from "@/components/story-link";

export default function NotFound() {
  return (
    <PageTransition>
      <main id="main" className="wrap pb-24 pt-16 md:pb-32 md:pt-24">
        <p className="t-meta">404</p>
        <h1 className="t-h1 mt-2">This page is not part of the story</h1>
        <p className="t-lead mt-4 max-w-[32rem]">The address may have changed. Start from the beginning.</p>
        <StoryLink href="/" className="btn btn-primary mt-8">
          Back to the beginning
        </StoryLink>
      </main>
    </PageTransition>
  );
}
