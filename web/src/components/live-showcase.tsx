import Image from "next/image";
import type { CSSProperties } from "react";
import { PassArrow } from "@/components/icons";
import { SectionHead } from "@/components/section-head";
import { shots } from "@/components/shots";
import { liveSites } from "@/content/profile";

/** The two products he built and runs, shown as the real screens in browser frames. */
export function LiveShowcase() {
  return (
    <section aria-labelledby="live-title" className="wrap pb-16 pt-14 md:pb-24 md:pt-20">
      <SectionHead
        id="live-title"
        title="Live in production"
        meta="Two products I built and run, open today."
        mark={<span className="live live-pulse" aria-hidden="true" />}
      />
      <ul className="mt-6 grid gap-4 md:mt-8 md:grid-cols-2 md:gap-6">
        {liveSites.map((s, i) => (
          <li key={s.domain} data-reveal style={{ "--i": i } as CSSProperties}>
            <a
              href={`https://${s.domain}`}
              target="_blank"
              rel="noopener"
              data-light
              data-tilt
              className="live-card group block rounded-[24px] p-3 md:p-4"
            >
              <span className="live-frame zoom-frame frame-move block overflow-clip rounded-[14px]">
                <span className="live-bar" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span className="live-url">{s.domain}</span>
                </span>
                <Image
                  src={shots[s.shot]}
                  alt={`The ${s.domain} home page`}
                  placeholder="blur"
                  sizes="(min-width: 1152px) 548px, (min-width: 768px) 46vw, 100vw"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </span>
              <span className="mt-4 flex items-end justify-between gap-4 px-1 pb-1 md:mt-5">
                <span>
                  <span className="nudge block text-[1.0625rem] font-medium tracking-[-0.01em]">{s.domain}</span>
                  <span className="t-meta block">{s.what}</span>
                </span>
                <span className="live-go" aria-hidden="true">
                  <PassArrow to="up-right" className="size-4" />
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
