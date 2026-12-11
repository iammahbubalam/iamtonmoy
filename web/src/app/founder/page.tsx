import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { PageTransition } from "@/components/page-transition";
import { StoryLink } from "@/components/story-link";
import { PartHeader } from "@/components/part-header";
import { Section } from "@/components/section";
import { NextPart } from "@/components/next-part";
import { PassArrow } from "@/components/icons";
import { Roll } from "@/components/roll";
import { shots } from "@/components/shots";
import { companies, partOf, projectSteps } from "@/content/profile";

const part = partOf("founder");

export const metadata: Metadata = {
  title: part.nav,
  description: `${part.lead} Agnos Limited, ZenDevz and Goowali.`,
  alternates: { canonical: part.href },
};

export default function FounderPage() {
  return (
    <PageTransition>
      <main id="main" data-page="founder">
        <PartHeader id="founder" />

        <Section id="companies" title="Companies">
          <div className="space-y-4 md:space-y-6">
            {companies.map((c) => (
              <article id={c.id} key={c.id} data-reveal className="panel grid overflow-clip md:grid-cols-12">
                <div className="flex flex-col p-6 md:col-span-6 md:p-8">
                  <p className="t-meta">{c.role}</p>
                  <h3 className="t-h2 mt-1">{c.name}</h3>
                  <p className="mt-3 max-w-[30rem] text-ink-2">{c.line}</p>

                  <dl className="mt-6 grid gap-4 border-t border-line pt-5 sm:grid-cols-3 sm:gap-5">
                    {c.points.map((p) => (
                      <div key={p.title}>
                        <dt className="text-[0.9375rem] font-medium">{p.title}</dt>
                        <dd className="t-meta mt-1">{p.text}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="actions mt-6 md:mt-auto md:pt-8">
                    {c.id === "agnos" && (
                      <StoryLink href="/contact" data-magnetic className="btn btn-primary">
                        <Roll>Start a project</Roll>
                      </StoryLink>
                    )}
                    {c.id === "zendevz" && (
                      <StoryLink href="/engineer/zendevz" data-magnetic className="btn btn-primary">
                        <Roll>How it works</Roll>
                      </StoryLink>
                    )}
                    <a href={c.href} target="_blank" rel="noopener" className="btn btn-secondary">
                      {c.domain}
                      <PassArrow to="up-right" className="size-3.5" />
                    </a>
                  </div>
                </div>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener"
                  tabIndex={-1}
                  aria-hidden="true"
                  className="relative block border-t border-line bg-bg p-4 md:col-span-6 md:border-l md:border-t-0 md:p-6"
                >
                  <span className="frame-move block overflow-clip rounded-[10px] border border-line md:h-full">
                    <Image
                      src={shots[c.shot]}
                      alt=""
                      placeholder="blur"
                      sizes="(min-width: 768px) 560px, 100vw"
                      className="aspect-[16/10] w-full object-cover object-top md:h-full md:aspect-auto"
                    />
                  </span>
                </a>
              </article>
            ))}
          </div>
        </Section>

        <Section id="how" title="How a project starts" meta="Briefs go to Agnos Limited. I read every one myself.">
          <ol className="steps grid gap-px overflow-clip rounded-[14px] border border-line bg-line md:grid-cols-3">
            {projectSteps.map((s, i) => (
              <li key={s.title} className="relative bg-surface p-6" style={{ "--i": i } as CSSProperties}>
                <span aria-hidden="true" className="step-bar absolute inset-x-0 top-0 h-0.5 bg-brand" />
                <div data-reveal>
                  <span className="step-badge t-num grid size-7 place-items-center rounded-full bg-brand-soft text-sm font-semibold text-accent">
                    {i + 1}
                  </span>
                  <p className="mt-4 font-medium">{s.title}</p>
                  <p className="t-meta mt-1">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <StoryLink href="/contact" className="group mt-6 inline-flex items-center gap-1.5 font-medium text-accent">
            Send a brief
            <PassArrow className="size-4" />
          </StoryLink>
        </Section>

        <NextPart after="founder" />
      </main>
    </PageTransition>
  );
}
