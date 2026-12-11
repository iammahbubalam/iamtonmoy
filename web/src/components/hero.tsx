import Image from "next/image";
import { StoryLink } from "@/components/story-link";
import { RevealWords, after } from "@/components/reveal-words";
import portrait from "@/assets/mahbub.png";
import { Download, PassArrow } from "@/components/icons";
import { Roll } from "@/components/roll";
import { HeroCircuit } from "@/components/hero-circuit";
import { intro, site } from "@/content/profile";

const words = site.name.split(" ").length;

export function Hero() {
  return (
    <section className="wrap relative grid gap-8 pb-14 pt-10 md:pb-20 md:pt-16 lg:grid-cols-12 lg:items-center lg:gap-x-12 lg:pb-24 lg:pt-20">
      <div className="hero-side relative isolate flex items-center gap-4 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:block">
        <div className="intro-portrait hero-portrait size-16 flex-none overflow-clip rounded-full bg-portrait lg:size-auto lg:rounded-[22px]">
          <Image
            src={portrait}
            alt={`Portrait of ${site.name}`}
            priority
            placeholder="blur"
            sizes="(min-width: 1024px) 420px, 64px"
            className="size-full origin-[50%_22%] scale-[1.9] object-cover lg:aspect-[4/5] lg:origin-bottom lg:scale-[1.06] lg:object-[50%_35%]"
          />
        </div>
        <span className="wire flex-1 lg:hidden" aria-hidden="true" />
        <HeroCircuit />
      </div>

      <div className="hero-copy lg:col-span-7 lg:row-start-1">
        <h1 className="t-display">
          <RevealWords text={site.name} />
        </h1>
        <p className="intro-rise t-lead mt-5 max-w-[34rem] md:mt-6" style={after(words)}>
          <span className="text-ink">{site.role}.</span> {intro}
        </p>

        <div className="intro-rise mt-8 flex flex-wrap gap-3" style={after(words, 90)}>
          <StoryLink href="/contact" data-magnetic className="btn btn-primary">
            <Roll>Start a project</Roll>
          </StoryLink>
          <a href={site.cv} download data-magnetic className="btn btn-secondary">
            <Download />
            <Roll>Download CV</Roll>
          </a>
        </div>

        <StoryLink
          href="/engineer/zendevz"
          className="intro-rise group mt-10 block max-w-[34rem] border-t border-line pt-5 md:mt-14"
          style={after(words, 180)}
        >
          <span className="flex items-center gap-2.5 font-medium">
            <span className="live live-pulse" aria-hidden="true" />
            <span className="nudge">ZenDevz</span>
            <PassArrow className="size-4 text-ink-3 group-hover:text-ink" />
          </span>
          <span className="mt-2 block text-[1.0625rem] leading-snug text-ink-2">
            Co-founded the company and designed its cloud: decentralized, distributed, democratized and sovereign.
          </span>
        </StoryLink>
      </div>
    </section>
  );
}
