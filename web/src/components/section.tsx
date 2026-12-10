import type { CSSProperties } from "react";
import { ScrollWords } from "@/components/scroll-text";

/**
 * A titled section on a part page. As it scrolls in, its rule draws across with a signal riding the
 * tip, the title rises word by word and the note under it follows (globals.css .rule).
 */
export function Section({
  id,
  title,
  meta,
  action,
  children,
}: {
  id: string;
  title: string;
  meta?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="wrap pb-16 md:pb-24">
      <div className="rule flex flex-wrap items-end justify-between gap-x-6 gap-y-3 pt-8 md:pt-10">
        <span className="rule-packet" aria-hidden="true" />
        <div>
          <h2 id={`${id}-title`} className="t-h2">
            <ScrollWords text={title} />
          </h2>
          {meta && (
            <p data-reveal className="t-meta mt-2 max-w-[34rem]" style={{ "--i": 2 } as CSSProperties}>
              {meta}
            </p>
          )}
        </div>
        {action}
      </div>
      <div className="mt-6 md:mt-8">{children}</div>
    </section>
  );
}
