import { timeline, toolkit } from "@/content/site";

export function Background() {
  return (
    <section aria-labelledby="bg-h" className="border-t border-ink/20 py-20 md:py-28">
      <div className="wrap">
        <h2 id="bg-h" className="heading">
          Background
        </h2>
        <div className="mt-12 grid gap-16 lg:grid-cols-2 lg:gap-20">
          <ol className="relative border-l border-ink/25">
            {timeline.map((t, i) => (
              <li key={t.org} className="relative pb-10 pl-7 last:pb-0">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[5px] top-1.5 size-[9px] rounded-full ${
                    i === 0 ? "bg-amber ring-2 ring-ink" : "bg-ink"
                  }`}
                />
                <p className="font-mono text-[0.78rem] uppercase tracking-wider text-mute">{t.when}</p>
                <h3 className="mt-1.5 text-xl font-semibold">
                  {t.role}, <span className="font-normal text-ink/85">{t.org}</span>
                </h3>
                <p className="mt-2 max-w-[34rem] text-mute">{t.text}</p>
              </li>
            ))}
          </ol>
          <dl className="self-start border-t border-ink/20">
            {toolkit.map((t) => (
              <div key={t.area} className="grid gap-x-6 gap-y-1.5 border-b border-ink/20 py-4 sm:grid-cols-[8.5rem_1fr]">
                <dt className="font-mono text-[0.82rem] font-semibold uppercase tracking-wide text-ink">{t.area}</dt>
                <dd className="text-[0.95rem] leading-relaxed text-mute">{t.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
