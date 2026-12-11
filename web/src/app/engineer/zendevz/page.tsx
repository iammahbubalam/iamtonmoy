import type { Metadata } from "next";
import Image from "next/image";
import { PageTransition } from "@/components/page-transition";
import { SystemHead } from "@/components/system-head";
import { ZendevzDiagram } from "@/components/zendevz-diagram";
import { Section } from "@/components/section";
import { Pager } from "@/components/pager";
import { Chevron, PassArrow } from "@/components/icons";
import { shots } from "@/components/shots";
import { operations, site, subsystems, systemBySlug } from "@/content/profile";

const s = systemBySlug("zendevz")!;

export const metadata: Metadata = {
  title: s.name,
  description:
    "How ZenDevz Cloud works: seven services that turn contributed Linux and Mac machines into a cloud used by 3,500+ people.",
  alternates: { canonical: "/engineer/zendevz" },
};

export default function ZendevzPage() {
  return (
    <PageTransition>
      <main id="main" data-page="system">
        <div aria-hidden="true" className="read-progress" />
        <SystemHead s={s} />

        <section aria-labelledby="map-title" className="wrap pb-16 md:pb-24">
          <h2 id="map-title" className="sr-only">
            Architecture
          </h2>
          <ZendevzDiagram />
        </section>

        <Section id="parts" title="Every part" meta="Seven services. Open any one for the detail.">
          <ul className="panel divide-y divide-line overflow-clip">
            {subsystems.map((x) => (
              <li key={x.id} data-reveal>
                <details className="group">
                  <summary className="flex items-start justify-between gap-6 p-5 md:px-6">
                    <span className="grid gap-1 md:grid-cols-[12rem_1fr] md:gap-8">
                      <span>
                        <span className="block font-semibold">{x.name}</span>
                        <span className="t-meta block">{x.role}</span>
                      </span>
                      <span className="text-[0.9375rem] text-ink-2">{x.text}</span>
                    </span>
                    <Chevron className="mt-1 size-4 flex-none text-ink-3" />
                  </summary>
                  <div className="px-5 pb-5 md:pl-[calc(12rem+3.5rem)] md:pr-6">
                    <ul className="space-y-2">
                      {x.points.map((p) => (
                        <li key={p} className="flex gap-3 text-[0.9375rem]">
                          <span aria-hidden="true" className="mt-[0.6rem] size-1 flex-none rounded-full bg-ink-3" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 flex flex-wrap gap-1.5">
                      {x.stack.map((t) => (
                        <span key={t} className="tag">
                          {t}
                        </span>
                      ))}
                    </p>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="ops" title="How it is run">
          <div className="grid gap-4 md:grid-cols-12 md:gap-6">
            <ul className="panel divide-y divide-line md:col-span-7">
              {operations.map((o) => (
                <li key={o} data-reveal className="flex gap-3 p-5 text-[0.9375rem] md:px-6">
                  <span aria-hidden="true" className="bullet-dot mt-[0.6rem] size-1.5 flex-none rounded-full bg-brand" />
                  {o}
                </li>
              ))}
            </ul>
            <a
              href={site.zendevz}
              target="_blank"
              rel="noopener"
              data-tilt
              className="panel group block p-3 transition-colors hover:border-line-2 md:col-span-5"
            >
              <span className="zoom-frame frame-move block overflow-clip rounded-[8px]">
                <Image
                  src={shots.zendevz}
                  alt="The zendevz.com home page"
                  placeholder="blur"
                  sizes="(min-width: 768px) 440px, 100vw"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </span>
              <span className="mt-3 flex items-center justify-between px-1 pb-1 text-[0.9375rem] font-medium">
                <span className="flex items-center gap-2">
                  <span className="live" aria-hidden="true" />
                  zendevz.com
                </span>
                <PassArrow to="up-right" className="size-4 text-ink-3 group-hover:text-ink" />
              </span>
            </a>
          </div>
        </Section>

        <Pager slug="zendevz" />
      </main>
    </PageTransition>
  );
}
