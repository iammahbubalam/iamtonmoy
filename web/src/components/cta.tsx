import { StoryLink } from "@/components/story-link";
import { site } from "@/content/profile";

export function Cta({ title = "Have a system that has to work?" }: { title?: string }) {
  return (
    <section aria-labelledby="cta-title" className="wrap pb-16 md:pb-24">
      <div data-light="bright" className="grid gap-8 rounded-[22px] bg-brand-deep px-6 py-10 text-white dark:ring-1 dark:ring-white/8 dark:ring-inset md:grid-cols-12 md:items-end md:px-12 md:py-14">
        <div className="md:col-span-7">
          <h2 id="cta-title" className="t-h1">
            {title}
          </h2>
          <p className="mt-4 max-w-[26rem] text-white/70">
            Send a brief. I reply myself, with an honest read on scope and fit.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
          <StoryLink href="/contact" className="btn bg-white text-brand-deep hover:bg-white/90">
            Start a project
          </StoryLink>
          <a
            href={`mailto:${site.email}`}
            className="btn text-white ring-1 ring-white/25 ring-inset hover:ring-white/70"
          >
            Email me
          </a>
        </div>
      </div>
    </section>
  );
}
