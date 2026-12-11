import Image from "next/image";
import { StoryLink } from "@/components/story-link";
import { RevealWords, after } from "@/components/reveal-words";
import portrait from "@/assets/mahbub.png";
import { Download, PassArrow } from "@/components/icons";
import { Roll } from "@/components/roll";
import { HeroCircuit } from "@/components/hero-circuit";
import { intro, site } from "@/content/profile";

const words = site.name.split(" ").length;
const roles = ["Founder", "Engineer", "Researcher"];

/**
 * The stage. A dark green panel with the portrait standing in an arch on its floor, his three
 * roles turning in one line, and the one company he is known for as a card on the arch's edge.
 * Signal lines come in from the left and plug into the arch (hero-circuit.tsx).
 */
export function Hero() {
  return (
    <section
      data-light="bright"
      data-scene="home"
      className="wrap relative grid stage hero-stage mt-3 gap-x-10 gap-y-0 px-6 pt-6 md:px-10 md:pt-8 lg:grid-cols-12 lg:px-14 lg:pt-12"
    >
      <div className="hero-side relative isolate mx-auto w-[min(100%,19rem)] self-end lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:mx-0 lg:w-full lg:self-stretch">
        <div className="hero-arch intro-arch hero-portrait bg-portrait">
          <Image
            src={portrait}
            alt={`Portrait of ${site.name}`}
            priority
            placeholder="blur"
            sizes="(min-width: 1024px) 440px, 304px"
            className="size-full scale-[1.22] object-cover object-[50%_18%] lg:scale-[1.04] lg:object-[50%_30%]"
          />
        </div>
        <HeroCircuit />
      </div>

      <div className="hero-copy center-sm relative z-10 -mt-12 pb-8 lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:mt-0 lg:self-center lg:pb-16">
        <h1 className="hero-name">
          <RevealWords text={site.name} />
        </h1>

        <p className="hero-role intro-rise" style={after(words)}>
          <span className="hero-roles-static">{site.role}.</span>
          <span className="hero-roles-window" aria-hidden="true">
            <span className="hero-roles-track">
              {[...roles, roles[0]].map((r, i) => (
                <span key={i}>{r}</span>
              ))}
            </span>
          </span>
        </p>

        <p className="intro-rise hero-lead" style={after(words, 60)}>
          {intro}
        </p>

        <div className="actions intro-rise mt-7 md:mt-9" style={after(words, 120)}>
          <StoryLink href="/contact" data-magnetic className="btn bg-white text-brand-deep hover:bg-white/90">
            <Roll>Start a project</Roll>
          </StoryLink>
          <a
            href={site.cv}
            download
            data-magnetic
            className="btn text-white ring-1 ring-inset ring-white/25 hover:ring-white/70"
          >
            <Download />
            <Roll>Download CV</Roll>
          </a>
        </div>
      </div>

      <StoryLink
        href="/engineer/zendevz"
        data-tilt
        className="hero-card intro-rise group relative z-20 mb-6 mt-2 lg:col-span-4 lg:col-start-6 lg:row-start-1 lg:mb-10 lg:mt-0 lg:self-end"
        style={after(words, 220)}
      >
        <span className="flex items-center gap-2.5 font-medium">
          <span className="live live-pulse" aria-hidden="true" />
          <span className="nudge">ZenDevz</span>
          <PassArrow className="ml-auto size-4 text-white/60 group-hover:text-white" />
        </span>
        <span className="mt-0.5 block text-[0.8125rem] text-[var(--stage-mint)]">Co-founder and system designer</span>
        <span className="mt-2.5 block text-[0.9375rem] leading-snug text-white/70">
          A sovereign cloud platform: distributed, decentralized and democratized.
        </span>
      </StoryLink>
    </section>
  );
}
