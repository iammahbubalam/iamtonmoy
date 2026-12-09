import Link from "next/link";
import { ArrowLeft } from "@/components/icons";
import type { System } from "@/content/profile";

/** Opens a system chapter: back link, name, one line, and three numbers. */
export function SystemHead({ s }: { s: System }) {
  return (
    <header className="wrap pb-10 pt-8 md:pb-14 md:pt-12">
      <Link href="/engineer#systems" className="group inline-flex items-center gap-1.5 text-[0.9375rem] text-ink-2 hover:text-ink">
        <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
        Part II, the engineer
      </Link>
      <p className="t-meta mt-8">{s.kind}</p>
      <h1 className="t-h1 mt-2">{s.name}</h1>
      <p className="t-lead mt-4 max-w-[38rem]">{s.line}</p>
      <ul className="mt-8 grid gap-px overflow-hidden rounded-[14px] border border-line bg-line sm:grid-cols-3">
        {s.metrics.map((m) => (
          <li key={m} className="bg-surface px-5 py-4 text-[0.9375rem] font-medium">
            {m}
          </li>
        ))}
      </ul>
    </header>
  );
}
