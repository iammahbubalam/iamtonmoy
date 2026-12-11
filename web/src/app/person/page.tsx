import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { PageTransition } from "@/components/page-transition";
import { StoryLink } from "@/components/story-link";
import portrait from "@/assets/mahbub.png";
import { PartHeader } from "@/components/part-header";
import { ProfileChips } from "@/components/profile-chips";
import { Section } from "@/components/section";
import { NextPart } from "@/components/next-part";
import { Download, PassArrow } from "@/components/icons";
import { ReadAlong } from "@/components/scroll-text";
import { Roll } from "@/components/roll";
import { education, partOf, principles, roleHref, roles, site, story, wakatime } from "@/content/profile";

const part = partOf("person");

export const metadata: Metadata = {
  title: "About",
  description: `${site.name}: ${site.role.toLowerCase()}. How it started, every role with its dates, education, and how I work.`,
  alternates: { canonical: part.href },
};

export default function PersonPage() {
  return (
    <PageTransition>
      <main id="main" data-page="person">
        <PartHeader id="person" />

        <Section id="story" title="The story">
          <div className="grid gap-8 md:grid-cols-12 md:gap-10">
            <div data-tilt className="md:col-span-5 md:self-start md:sticky md:top-24">
              <div className="frame-move overflow-clip rounded-[18px] bg-portrait">
                <Image
                  src={portrait}
                  alt={`Portrait of ${site.name}`}
                  placeholder="blur"
                  sizes="(min-width: 768px) 440px, 100vw"
                  className="aspect-[4/5] w-full object-cover object-[50%_30%]"
                />
              </div>
            </div>
            <div className="md:col-span-7 md:pt-2">
              <div className="max-w-[38rem] space-y-5 text-[1.0625rem] leading-relaxed text-ink-2 md:text-lg">
                {story.map((para, i) => (
                  <p
                    key={para}
                    data-story
                    className={
                      i === 0
                        ? "t-lead text-ink"
                        : i === story.length - 1
                          ? "border-l-2 border-accent pl-4 font-medium text-ink"
                          : undefined
                    }
                  >
                    <ReadAlong text={para} />
                  </p>
                ))}
              </div>

              <div data-reveal className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-6">
                <a href={wakatime.href} target="_blank" rel="noopener" className="hit inline-flex h-5 shrink-0 items-center">
                  {/* A live badge from WakaTime (an SVG on their server), so a plain img rather than next/image. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={wakatime.badge} alt={wakatime.alt} height={20} loading="lazy" decoding="async" className="h-5 w-auto" />
                </a>
                <p className="t-meta max-w-[24rem]">
                  Tracked by WakaTime since April 2022. It sees only about half of the time I really spend coding, so the real number is higher.
                </p>
              </div>

              <div className="actions mt-8">
                <a href={site.cv} download data-magnetic className="btn btn-primary">
                  <Download />
                  <Roll>Download CV</Roll>
                </a>
                <StoryLink href="/contact" data-magnetic className="btn btn-secondary">
                  <Roll>Get in touch</Roll>
                </StoryLink>
              </div>
            </div>
          </div>
        </Section>

        <Section id="record" title="The record" meta="Every role, with its dates. Each one is told in full in its part.">
          <ol className="record panel divide-y divide-line overflow-clip">
            {roles.map((r) => (
              <li key={r.id}>
                <StoryLink
                  href={roleHref(r) as `/${string}`}
                  className="group grid gap-x-8 gap-y-1 p-5 transition-colors hover:bg-surface-2 md:grid-cols-[12rem_minmax(0,1fr)_auto] md:items-center md:px-6"
                >
                  <span className="t-meta t-num flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={r.current ? "live rec-dot" : "rec-dot size-2 flex-none rounded-full bg-line-2"}
                    />
                    {r.when}
                  </span>
                  <span className="max-md:pl-4">
                    <span className="block font-semibold">{r.title}</span>
                    <span className="block text-[0.9375rem] text-ink-2">{r.org}</span>
                  </span>
                  <span className="mt-2 flex items-center gap-1.5 text-sm text-ink-3 group-hover:text-ink max-md:pl-4 md:mt-0">
                    Part {partOf(r.part).n}
                    <PassArrow className="size-4" />
                  </span>
                </StoryLink>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="education" title="Education">
          <div data-reveal className="panel grid gap-6 p-6 md:grid-cols-12 md:p-8">
            <div className="md:col-span-6">
              <p className="font-semibold">{education.degree}</p>
              <p className="mt-1 text-ink-2">{education.school}</p>
              <address className="t-meta mt-1 not-italic">
                {`${education.address.street}, ${education.address.city}\u00a0${education.address.postalCode}, ${education.address.country}`}
              </address>
              <p className="t-meta t-num mt-1">Graduated {education.year}</p>
            </div>
            <ul className="space-y-2 md:col-span-6">
              {education.details.map((d) => (
                <li key={d} className="flex gap-3 text-[0.9375rem]">
                  <span aria-hidden="true" className="mt-[0.6rem] size-1.5 flex-none rounded-full bg-brand" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section id="how" title="How I work">
          <ul className="principles grid gap-px overflow-clip rounded-[14px] border border-line bg-line md:grid-cols-3">
            {principles.map((p, i) => (
              <li key={p.title} className="bg-surface">
                <StoryLink href={p.href} data-light data-reveal style={{ "--i": i } as CSSProperties} className="group flex h-full flex-col p-6 transition-colors hover:bg-surface-2">
                  <p className="font-semibold">{p.title}</p>
                  <p className="t-meta mt-1">{p.text}</p>
                  <span className="mt-6 flex items-center gap-1.5 text-sm font-medium text-accent md:mt-auto md:pt-6">
                    See it in practice
                    <PassArrow className="size-4" />
                  </span>
                </StoryLink>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="elsewhere" title="Elsewhere">
          <ProfileChips email whatsapp />
        </Section>

        <NextPart after="person" />
      </main>
    </PageTransition>
  );
}
