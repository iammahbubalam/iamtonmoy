import type { CSSProperties, ReactNode } from "react";
import { ScrollWords } from "@/components/scroll-text";

/**
 * The heading of a home page section: the title rises word by word as it arrives, a line of
 * context under it, and an optional action on the right that drops below on a narrow screen.
 */
export function SectionHead({
  id,
  title,
  meta,
  mark,
  action,
}: {
  id: string;
  title: string;
  meta?: string;
  /** Sits before the title (the live dot). */
  mark?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <div>
        <h2 id={id} className="t-h2 flex items-center gap-3">
          {mark}
          <span>
            <ScrollWords text={title} />
          </span>
        </h2>
        {meta && (
          <p data-reveal className="t-meta mt-2 max-w-[34rem]" style={{ "--i": 2 } as CSSProperties}>
            {meta}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}
