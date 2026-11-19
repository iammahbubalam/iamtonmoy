"use cache";

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/header";
import { ContactBand } from "@/components/contact-band";
import { shots } from "@/components/shots";
import { cases, pageMetadata, slugOf } from "@/content/site";

export async function generateStaticParams() {
  return cases.map((c) => ({ slug: slugOf(c.name) }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = cases.find((x) => slugOf(x.name) === slug);
  if (!c) return {};
  return pageMetadata({
    title: c.name,
    description: `${c.line}. ${c.result}`,
    path: `/work/${slug}`,
  });
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const i = cases.findIndex((x) => slugOf(x.name) === slug);
  if (i < 0) notFound();
  const c = cases[i];
  const prev = cases[(i - 1 + cases.length) % cases.length];
  const next = cases[(i + 1) % cases.length];

  return (
    <>
      <Header current="/work" />
      <main id="main">
        <article>
          <header className="pb-14 pt-40 md:pb-20 md:pt-44">
            <div className="wrap">
              <div className="flex flex-wrap items-center gap-3">
                <Link href="/work" className="link text-[0.95rem] font-medium">
                  &larr; All work
                </Link>
                <span aria-hidden="true" className="text-ink/30">
                  /
                </span>
                <span className="font-mono text-[0.78rem] uppercase tracking-wider text-mute">{c.category}</span>
              </div>
              <h1 className="mt-6 text-[clamp(2.5rem,7vw,6rem)] font-bold font-stretch-[122%] leading-[0.95] tracking-[-0.03em]">
                {c.name}
              </h1>
              <p className="mt-6 max-w-[42rem] text-xl leading-snug md:text-2xl">{c.line}</p>
              <ul className="mt-7 flex flex-wrap gap-2.5" aria-label="Key project metrics">
                {c.metrics.map((metric) => (
                  <li
                    key={metric}
                    className="rounded-full border border-ink/20 bg-white/75 px-3.5 py-1 font-mono text-[0.78rem] font-medium text-ink"
                  >
                    {metric}
                  </li>
                ))}
              </ul>
            </div>
          </header>

          {c.shots && c.shots.length > 0 && (
            <div className="wrap grid gap-6 pb-14 sm:grid-cols-2 md:pb-20">
              {c.shots.map((k) => (
                <figure key={k}>
                  <div className="overflow-hidden rounded-md border border-ink/15 bg-white">
                    <Image
                      src={shots[k]}
                      alt={`Home page of ${k}.com`}
                      placeholder="blur"
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="mt-3 text-[0.95rem] text-mute">
                    <a href={`https://${k}.com`} target="_blank" rel="noopener" className="link">
                      {k}.com
                    </a>
                    , live on Kommerz
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          <div className="wrap grid gap-12 border-t border-ink/25 py-14 md:py-20 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
            <div>
              <h2 className="text-xl font-semibold font-stretch-[112%]">The problem</h2>
              <p className="mt-4 max-w-[32rem] text-lg text-mute">{c.problem}</p>
              <dl className="mt-10 max-w-[32rem] border-t border-ink/20 text-[0.95rem]">
                <div className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-ink/20 py-3">
                  <dt className="text-mute">In short</dt>
                  <dd className="font-semibold">{c.figure}</dd>
                </div>
                <div className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-ink/20 py-3">
                  <dt className="text-mute">Built with</dt>
                  <dd className="font-mono text-[0.8rem] leading-relaxed">{c.stack}</dd>
                </div>
              </dl>
            </div>
            <div>
              <h2 className="text-xl font-semibold font-stretch-[112%]">What I built</h2>
              <ul className="mt-4 max-w-[42rem] space-y-4 text-lg text-mute">
                {c.built.map((b) => (
                  <li key={b} className="border-l-2 border-ink/25 pl-5">
                    {b}
                  </li>
                ))}
              </ul>
              <h2 className="mt-12 text-xl font-semibold font-stretch-[112%]">The result</h2>
              <p className="mt-4 max-w-[42rem] text-xl leading-snug md:text-2xl">{c.result}</p>
            </div>
          </div>
        </article>

        <nav
          aria-label="More case studies"
          className="wrap grid gap-8 border-t border-ink/25 py-10 sm:grid-cols-2"
        >
          <div>
            <Link href={`/work/${slugOf(prev.name)}`} className="group inline-block">
              <span className="block font-mono text-[0.78rem] uppercase tracking-wider text-mute">
                &larr; Previous project
              </span>
              <span className="mt-1 block text-2xl font-semibold font-stretch-[112%] underline-offset-[0.18em] group-hover:underline md:text-3xl">
                {prev.name}
              </span>
            </Link>
          </div>
          <div className="sm:text-right">
            <Link href={`/work/${slugOf(next.name)}`} className="group inline-block">
              <span className="block font-mono text-[0.78rem] uppercase tracking-wider text-mute">
                Next project &rarr;
              </span>
              <span className="mt-1 block text-2xl font-semibold font-stretch-[112%] underline-offset-[0.18em] group-hover:underline md:text-3xl">
                {next.name}
              </span>
            </Link>
          </div>
        </nav>
        <ContactBand />
      </main>
    </>
  );
}
