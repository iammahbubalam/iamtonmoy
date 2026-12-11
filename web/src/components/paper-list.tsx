import { Chevron, PassArrow } from "@/components/icons";
import { site, type Paper } from "@/content/profile";

function Authors({ p }: { p: Paper }) {
  return (
    <p className="text-[0.9375rem] leading-relaxed text-ink-2">
      {p.authors.map((name, i) => (
        <span key={name}>
          {/* A name stays on one line; the list wraps between names. */}
          <span className="whitespace-nowrap">
            {name === site.fullName ? <strong className="font-semibold text-ink">{name}</strong> : name}
            {p.coFirst !== undefined && i < p.coFirst ? "*" : ""}
          </span>
          {i < p.authors.length - 1 ? ", " : ""}
        </span>
      ))}
    </p>
  );
}

export function PaperList({ items }: { items: Paper[] }) {
  return (
    <ul className="panel divide-y divide-line overflow-clip">
      {items.map((p) => (
        <li key={p.id} id={p.id} data-reveal className="paper p-5 md:p-6">
          <div className="grid gap-x-8 gap-y-3 md:grid-cols-[9rem_minmax(0,1fr)]">
            <div className="flex flex-wrap items-center gap-2 md:flex-col md:items-start md:gap-1.5">
              <span className="venue-stamp t-num font-semibold">
                {p.venue} {p.year}
              </span>
              <span
                className={
                  p.status === "Published"
                    ? "rounded-full bg-brand-soft px-2 py-0.5 text-xs font-medium text-accent"
                    : "rounded-full px-2 py-0.5 text-xs font-medium text-ink-3 shadow-[inset_0_0_0_1px_var(--color-line-2)]"
                }
              >
                {p.status}
              </span>
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold leading-snug tracking-[-0.01em]">{p.title}</h3>
              <p className="t-meta mt-1.5">
                {p.role}. {p.where}.
              </p>
              <p className="mt-3 text-[0.9375rem] text-ink-2">{p.note}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                {p.links?.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener"
                    className="hit inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-hover"
                  >
                    {l.label}
                    <PassArrow to="up-right" className="size-3.5" />
                  </a>
                ))}
                <details className="group w-full">
                  <summary className="hit inline-flex items-center gap-1 text-sm text-ink-3 hover:text-ink">
                    Authors
                    <Chevron className="size-3.5" />
                  </summary>
                  <div className="mt-2">
                    <Authors p={p} />
                    {p.coFirst && <p className="t-meta mt-1">* Equal contribution.</p>}
                  </div>
                </details>
              </div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
