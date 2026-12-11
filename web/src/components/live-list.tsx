import type { CSSProperties } from "react";
import { PassArrow } from "@/components/icons";
import { liveSites } from "@/content/profile";

/** Domains as ruled rows, each opening the site: one column, or two from small screens up. Shared by the home page and the engineer page. */
export function SiteRows({
  sites,
  columns = 2,
  className = "",
}: {
  sites: readonly { domain: string; what: string }[];
  columns?: 1 | 2;
  className?: string;
}) {
  return (
    <ul className={`grid gap-x-8 ${columns === 2 ? "sm:grid-cols-2" : ""} ${className}`}>
      {sites.map((s, i) => (
        <li
          key={s.domain}
          data-reveal
          style={{ "--i": (i % 2) + 1 } as CSSProperties}
          className={`border-t border-line first:border-t-0 ${columns === 2 ? "sm:[&:nth-child(2)]:border-t-0" : ""}`}
        >
          <a
            href={`https://${s.domain}`}
            target="_blank"
            rel="noopener"
            className="sweep group flex items-center justify-between gap-4 py-3"
          >
            <span className="nudge flex items-center gap-1.5 text-[0.9375rem] font-medium">
              {s.domain}
              <PassArrow to="up-right" className="size-3.5 text-ink-3 transition-colors group-hover:text-ink" />
            </span>
            <span className="t-meta text-right">{s.what}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function LiveList() {
  return (
    <section aria-labelledby="live-title" className="wrap pb-16 md:pb-24">
      <div className="panel grid gap-6 p-6 md:grid-cols-12 md:gap-10 md:p-8">
        <div data-reveal className="md:col-span-4">
          <h2 id="live-title" className="t-h3 flex items-center gap-2.5">
            <span className="live live-pulse" aria-hidden="true" />
            Live in production
          </h2>
          <p className="t-meta mt-2 max-w-[16rem]">Two products I built and run, live today.</p>
        </div>
        <SiteRows sites={liveSites} columns={1} className="md:col-span-8" />
      </div>
    </section>
  );
}
