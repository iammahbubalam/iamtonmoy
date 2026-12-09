import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import type { System } from "@/content/profile";

/** Systems as one ruled list inside a panel. Each row opens its chapter. */
export function SystemList({ items }: { items: System[] }) {
  return (
    <ul className="panel divide-y divide-line overflow-hidden">
      {items.map((s) => (
        <li key={s.slug}>
          <Link
            href={`/engineer/${s.slug}`}
            className="group grid gap-x-8 gap-y-1 p-5 transition-colors hover:bg-[#fafbf9] md:grid-cols-[14rem_minmax(0,1fr)_auto] md:items-center md:px-6"
          >
            <span>
              <span className="block font-semibold tracking-[-0.01em]">{s.name}</span>
              <span className="t-meta block">{s.kind}</span>
            </span>
            <span className="text-[0.9375rem] text-ink-2">{s.line}</span>
            <span className="mt-2 flex items-center justify-between gap-4 md:mt-0 md:justify-end">
              <span className="t-num text-sm font-medium">{s.figure}</span>
              <ArrowRight className="size-4 text-ink-3 transition-transform group-hover:translate-x-0.5 group-hover:text-ink" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
