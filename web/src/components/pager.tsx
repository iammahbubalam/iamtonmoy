import Link from "next/link";
import { ArrowLeft, ArrowRight } from "@/components/icons";
import { systems } from "@/content/profile";

/** Previous and next system, in the order Part II lists them. */
export function Pager({ slug }: { slug: string }) {
  const i = systems.findIndex((s) => s.slug === slug);
  const prev = systems[(i - 1 + systems.length) % systems.length];
  const next = systems[(i + 1) % systems.length];
  return (
    <nav aria-label="More systems" className="wrap grid grid-cols-2 gap-3 pb-16 md:pb-24">
      <Link href={`/engineer/${prev.slug}`} className="panel group flex items-center gap-3 p-4 hover:border-line-2 md:gap-4 md:p-5">
        <ArrowLeft className="size-4 text-ink-3 transition-transform group-hover:-translate-x-0.5" />
        <span>
          <span className="t-meta block">Previous</span>
          <span className="font-semibold">{prev.name}</span>
        </span>
      </Link>
      <Link
        href={`/engineer/${next.slug}`}
        className="panel group flex items-center justify-end gap-3 p-4 text-right hover:border-line-2 md:gap-4 md:p-5"
      >
        <span>
          <span className="t-meta block">Next</span>
          <span className="font-semibold">{next.name}</span>
        </span>
        <ArrowRight className="size-4 text-ink-3 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </nav>
  );
}
