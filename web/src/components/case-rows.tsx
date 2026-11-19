import Link from "next/link";
import { cases, slugOf } from "@/content/site";

export function CaseRows({ limit }: { limit?: number }) {
  const list = limit ? cases.slice(0, limit) : cases;
  return (
    <ul className="border-t border-ink/25">
      {list.map((c, i) => {
        const stackTags = c.stack
          .split(",")
          .map((t) => t.trim())
          .slice(0, 4);
        return (
          <li key={c.name} className="border-b border-ink/25">
            <Link
              href={`/work/${slugOf(c.name)}`}
              className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-3 py-6 transition-colors md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1.4fr)_auto] md:py-7"
            >
              <span className="tabular hidden font-mono text-[0.8rem] text-mute md:inline">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-3xl font-semibold font-stretch-[112%] tracking-tight underline-offset-[0.18em] group-hover:underline md:text-[2.5rem] md:leading-none">
                {c.name}
              </span>
              <span className="order-3 col-span-2 flex flex-col gap-2.5 md:order-none md:col-span-1">
                <span className="text-lg leading-snug">{c.line}</span>
                <span className="flex flex-wrap gap-1.5">
                  {stackTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-ink/15 bg-white/60 px-2 py-0.5 font-mono text-[0.72rem] text-mute"
                    >
                      {tag}
                    </span>
                  ))}
                </span>
              </span>
              <span className="inline-flex items-center justify-end gap-3 text-right">
                <span className="rounded-full border border-ink/20 bg-white/70 px-3 py-1 font-mono text-[0.78rem] font-medium text-ink">
                  {c.figure}
                </span>
                <span
                  aria-hidden="true"
                  className="text-lg text-mute transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ink"
                >
                  &rarr;
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
