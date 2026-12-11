import type { CSSProperties } from "react";
import { toolkit } from "@/content/profile";

/**
 * Technical skills. Each area is a row under a rule that draws as it arrives, with a signal riding
 * its tip. The technologies he builds with most are the large type and rise one by one; the rest
 * sit quietly underneath. Hovering one lights it and dims its neighbours (globals.css .skill).
 */
export function Skills() {
  return (
    <dl className="border-b border-line">
      {toolkit.map((t) => (
        <div key={t.area} className="skill-row rule grid gap-x-10 gap-y-3 py-6 md:grid-cols-[13rem_1fr] md:py-7">
          <span className="rule-packet" aria-hidden="true" />
          <dt className="text-[0.9375rem] font-medium text-ink-2 md:pt-2">{t.area}</dt>
          <dd>
            <ul className="skill-major flex flex-wrap items-baseline gap-x-6 gap-y-1 text-[1.25rem] font-semibold leading-snug tracking-[-0.02em] md:gap-x-8 md:text-[1.5rem]">
              {t.major.map((m, i) => (
                <li key={m} className="skill">
                  <span className="sw-mask">
                    <span className="sw-word" style={{ "--i": i } as CSSProperties}>
                      {m}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="skill-also mt-2 max-w-[44rem] text-[0.9375rem] leading-relaxed">{t.also.join(", ")}</p>
          </dd>
        </div>
      ))}
    </dl>
  );
}
