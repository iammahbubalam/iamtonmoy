import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PartHeader } from "@/components/part-header";
import { Section } from "@/components/section";
import { NextPart } from "@/components/next-part";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { shots } from "@/components/shots";
import { companies, partOf, projectSteps } from "@/content/profile";

const part = partOf("founder");

export const metadata: Metadata = {
  title: part.nav,
  description: `${part.lead} Agnos Limited and ZenDevz.`,
  alternates: { canonical: part.href },
};

export default function FounderPage() {
  return (
    <main id="main">
      <PartHeader id="founder" />

      <Section id="companies" title="Companies">
        <div className="space-y-4 md:space-y-6">
          {companies.map((c) => (
            <article id={c.id} key={c.id} className="panel grid overflow-hidden md:grid-cols-12">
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

                <div className="mt-6 flex flex-wrap gap-2.5 md:mt-auto md:pt-8">
                  {c.id === "agnos" ? (
                    <Link href="/contact" className="btn btn-primary">
                      Start a project
                    </Link>
                  ) : (
                    <Link href="/engineer/zendevz" className="btn btn-primary">
                      How it works
                    </Link>
                  )}
                  <a href={c.href} target="_blank" rel="noopener" className="btn btn-secondary">
                    {c.domain}
                    <ArrowUpRight />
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
                <Image
                  src={shots[c.shot]}
                  alt=""
                  placeholder="blur"
                  sizes="(min-width: 768px) 560px, 100vw"
                  className="aspect-[16/10] w-full rounded-[10px] border border-line object-cover object-top md:h-full md:aspect-auto"
                />
              </a>
            </article>
          ))}
        </div>
      </Section>

      <Section id="how" title="How a project starts" meta="Briefs go to Agnos Limited. I read every one myself.">
        <ol className="grid gap-px overflow-hidden rounded-[14px] border border-line bg-line md:grid-cols-3">
          {projectSteps.map((s, i) => (
            <li key={s.title} className="bg-surface p-6">
              <span className="t-num grid size-7 place-items-center rounded-full bg-brand-soft text-sm font-semibold text-brand">
                {i + 1}
              </span>
              <p className="mt-4 font-medium">{s.title}</p>
              <p className="t-meta mt-1">{s.text}</p>
            </li>
          ))}
        </ol>
        <Link href="/contact" className="group mt-6 inline-flex items-center gap-1.5 font-medium text-brand">
          Send a brief
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </Section>

      <NextPart after="founder" />
    </main>
  );
}
