import Image from "next/image";
import { StoryLink } from "@/components/story-link";
import { RevealWords, after } from "@/components/reveal-words";
import portrait from "@/assets/mahbub.png";
import { Download } from "@/components/icons";
import { intro, site } from "@/content/profile";

const words = site.name.split(" ").length;

export function Hero() {
  return (
    <section className="wrap grid gap-8 pb-14 pt-10 md:pb-20 md:pt-16 lg:grid-cols-12 lg:items-center lg:gap-x-12 lg:pb-24 lg:pt-20">
      <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1">
        <div className="intro-portrait hero-portrait size-16 overflow-hidden rounded-full bg-portrait lg:size-auto lg:rounded-[22px]">
          <Image
            src={portrait}
            alt={`Portrait of ${site.name}`}
            priority
            placeholder="blur"
            sizes="(min-width: 1024px) 420px, 64px"
            className="size-full origin-[50%_22%] scale-[1.9] object-cover lg:aspect-[4/5] lg:origin-bottom lg:scale-[1.06] lg:object-[50%_35%]"
          />
        </div>
      </div>

      <div className="lg:col-span-7 lg:row-start-1">
        <h1 className="t-display">
          <RevealWords text={site.name} />
        </h1>
        <p className="intro-rise t-lead mt-5 max-w-[34rem] md:mt-6" style={after(words)}>
          <span className="text-ink">{site.role}.</span> {intro}
        </p>

        <div className="intro-rise mt-8 flex flex-wrap gap-3" style={after(words, 90)}>
          <StoryLink href="/contact" className="btn btn-primary">
            Start a project
          </StoryLink>
          <a href={site.cv} download className="btn btn-secondary">
            <Download />
            Download CV
          </a>
        </div>

        <dl
          className="intro-rise mt-10 grid max-w-[34rem] grid-cols-2 gap-x-6 border-t border-line pt-5 md:mt-14"
          style={after(words, 180)}
        >
          <div>
            <dt className="t-meta">Now</dt>
            <dd className="mt-1 flex items-start gap-2 text-[0.9375rem] font-medium">
              <span className="live live-pulse mt-[0.5rem]" aria-hidden="true" />
              Agnos Limited, ZenDevz
            </dd>
          </div>
          <div>
            <dt className="t-meta">Based in</dt>
            <dd className="mt-1 text-[0.9375rem] font-medium">{site.location}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
