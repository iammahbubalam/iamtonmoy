import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { PageTransition } from "@/components/page-transition";
import { PartHeader } from "@/components/part-header";
import { Section } from "@/components/section";
import { NextPart } from "@/components/next-part";
import { SystemList } from "@/components/system-list";
import { PassArrow } from "@/components/icons";
import { shots } from "@/components/shots";
import { groups, liveSites, partOf, systems, toolkit } from "@/content/profile";

const part = partOf("engineer");
// The first live site leads the grid; it carries its system's one-line description.
const leadLine = systems.find((x) => x.slug === liveSites[0].shot)?.line;

export const metadata: Metadata = {
  title: part.nav,
  description: `${part.lead} Eight systems, from a 10,000-user exam platform to a cloud built from spare machines.`,
  alternates: { canonical: part.href },
};

export default function EngineerPage() {
  return (
    <PageTransition>
      <main id="main">
        <PartHeader id="engineer" />

        <Section id="systems" title="Systems" meta="Eight systems in three areas. Each one opens to the problem, the build and the result.">
          <div className="space-y-8 md:space-y-10">
            {groups.map((g) => (
              <div key={g.id} id={g.id}>
                <h3 className="t-h3 mb-3">{g.title}</h3>
                <SystemList items={systems.filter((s) => s.group === g.id)} />
              </div>
            ))}
          </div>
        </Section>

        <Section id="live" title="Live in production" meta="Seven sites and platforms I built, running today.">
          <ul className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-3">
            {liveSites.map((s, i) => {
              const lead = i === 0;
              return (
                <li key={s.domain} data-reveal style={{ "--i": lead ? 0 : (i - 1) % 3 } as CSSProperties} className={lead ? "col-span-2 lg:col-span-3" : undefined}>
                  <a
                    href={`https://${s.domain}`}
                    target="_blank"
                    rel="noopener"
                    data-light
                    className={`panel group block h-full overflow-clip transition-colors hover:border-line-2 ${
                      lead ? "md:grid md:grid-cols-12" : ""
                    }`}
                  >
                    <span
                      className={`block border-line bg-bg ${
                        lead ? "border-b p-3 md:col-span-8 md:border-b-0 md:border-r md:p-5" : "border-b p-2 md:p-3"
                      }`}
                    >
                      <span className="zoom-frame frame-move block overflow-clip rounded-[8px]">
                        <Image
                          src={shots[s.shot]}
                          alt={`The ${s.domain} home page`}
                          placeholder="blur"
                          sizes={lead ? "(min-width: 768px) 720px, 100vw" : "(min-width: 1024px) 360px, 50vw"}
                          className="aspect-[16/10] w-full object-cover object-top"
                        />
                      </span>
                    </span>
                    <span
                      className={`flex justify-between gap-3 ${
                        lead
                          ? "items-center px-4 py-3.5 md:col-span-4 md:flex-col md:items-start md:p-6"
                          : "items-center px-3 py-3 md:px-4 md:py-3.5"
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="flex items-center gap-2 font-medium max-md:text-sm md:text-[0.9375rem]">
                          <span className={lead ? "live live-pulse" : "live max-md:hidden"} aria-hidden="true" />
                          <span className="truncate">{s.domain}</span>
                        </span>
                        <span className={`t-meta mt-0.5 block max-md:text-[0.8125rem] ${lead ? "pl-4" : "md:pl-4"}`}>{s.what}</span>
                        {lead && leadLine ? (
                          <span className="mt-4 hidden max-w-[22rem] pl-4 text-ink-2 md:block">{leadLine}</span>
                        ) : null}
                      </span>
                      {lead ? (
                        <span className="btn btn-secondary h-9 flex-none max-md:hidden">
                          Visit <PassArrow to="up-right" className="size-3.5" />
                        </span>
                      ) : null}
                      <PassArrow
                        to="up-right"
                        className={`size-4 flex-none text-ink-3 transition-colors group-hover:text-ink ${
                          lead ? "md:hidden" : "max-md:hidden"
                        }`}
                      />
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </Section>

        <Section id="toolkit" title="Toolkit">
          <dl className="panel divide-y divide-line">
            {toolkit.map((t) => (
              <div key={t.area} data-reveal className="grid gap-3 p-5 md:grid-cols-[14rem_1fr] md:items-center md:px-6">
                <dt className="text-[0.9375rem] font-medium">{t.area}</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {t.items.map((i) => (
                    <span key={i} className="tag">
                      {i}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <NextPart after="engineer" />
      </main>
    </PageTransition>
  );
}
