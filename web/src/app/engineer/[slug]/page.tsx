"use cache";

import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SystemHead } from "@/components/system-head";
import { Pager } from "@/components/pager";
import { shots } from "@/components/shots";
import { systemBySlug, systems } from "@/content/profile";

export async function generateStaticParams() {
  return systems.filter((s) => s.slug !== "zendevz").map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/engineer/[slug]">): Promise<Metadata> {
  const s = systemBySlug((await params).slug);
  if (!s) return {};
  return { title: s.name, description: `${s.line} ${s.result}`, alternates: { canonical: `/engineer/${s.slug}` } };
}

export default async function SystemPage({ params }: PageProps<"/engineer/[slug]">) {
  const s = systemBySlug((await params).slug);
  if (!s || s.slug === "zendevz") notFound();

  return (
    <main id="main">
      <SystemHead s={s} />

      {s.shots && (
        <div className="wrap grid gap-4 pb-12 sm:grid-cols-2 md:pb-16">
          {s.shots.map((k) => (
            <a key={k} href={`https://${k}.com`} target="_blank" rel="noopener" className="panel block p-3">
              <Image
                src={shots[k]}
                alt={`The ${k}.com storefront, running on ${s.name}`}
                placeholder="blur"
                sizes="(min-width: 640px) 50vw, 100vw"
                className="aspect-[16/10] w-full rounded-[8px] object-cover object-top"
              />
              <span className="t-meta mt-3 flex items-center gap-2 px-1">
                <span className="live" aria-hidden="true" />
                {k}.com
              </span>
            </a>
          ))}
        </div>
      )}

      <article className="wrap pb-16 md:pb-24">
        <div className="grid gap-10 border-t border-line pt-8 md:grid-cols-12 md:gap-x-10 md:pt-10">
          <h2 className="t-h3 md:col-span-4">The problem</h2>
          <p className="text-lg leading-relaxed text-ink-2 md:col-span-8">{s.problem}</p>

          <h2 className="t-h3 md:col-span-4">What I built</h2>
          <ul className="space-y-3 md:col-span-8">
            {s.built.map((b) => (
              <li key={b} className="flex gap-4 text-[1.0625rem] leading-relaxed">
                <span aria-hidden="true" className="mt-[0.7rem] size-1.5 flex-none rounded-full bg-brand" />
                {b}
              </li>
            ))}
          </ul>

          <h2 className="t-h3 md:col-span-4">The result</h2>
          <p className="panel p-5 text-lg font-medium leading-snug md:col-span-8 md:p-6">{s.result}</p>

          <h2 className="t-h3 md:col-span-4">Built with</h2>
          <ul className="flex flex-wrap gap-1.5 md:col-span-8">
            {s.stack.map((t) => (
              <li key={t} className="tag">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </article>

      <Pager slug={s.slug} />
    </main>
  );
}
