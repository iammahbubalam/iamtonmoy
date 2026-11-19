import { papers } from "@/content/site";

export function Research({ top = false }: { top?: boolean }) {
  const H = top ? "h1" : "h2";
  return (
    <section
      aria-labelledby="research-h"
      className={top ? "pb-20 pt-40 md:pb-28 md:pt-44" : "border-t border-ink/20 py-20 md:py-28"}
    >
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <H id="research-h" className="heading">
            Research
          </H>
          <p className="mt-6 max-w-[30rem] text-mute">
            Six papers in 2026—three published across ACL, Springer Nature, and Wiley, and three under review. My work
            examines multilingual bias and factuality in language models alongside few-shot medical imaging.
          </p>
          <p className="mt-4 max-w-[30rem] text-mute">
            The practical takeaway for engineering teams: I understand how AI systems fail, drift, and hallucinate
            before shipping them into production.
          </p>
        </div>
        <ol className="border-t border-ink/20">
          {papers.map((p) => {
            const published = p.status === "Published";
            return (
              <li
                key={p.venue}
                className="grid gap-x-8 gap-y-3 border-b border-ink/20 py-7 sm:grid-cols-[9.5rem_1fr]"
              >
                <div className="flex flex-row items-center justify-between gap-2 sm:flex-col sm:items-start sm:justify-start">
                  <p className="font-mono text-sm font-bold tracking-tight text-ink">{p.venue}</p>
                  <span
                    className={
                      published
                        ? "inline-block rounded-full bg-amber/35 px-2.5 py-0.5 font-mono text-[0.72rem] font-semibold text-ink"
                        : "inline-block rounded-full border border-ink/25 px-2.5 py-0.5 font-mono text-[0.72rem] text-mute"
                    }
                  >
                    {p.status}
                  </span>
                </div>
                <div>
                  <p className="text-lg font-semibold leading-snug text-ink">{p.title}</p>
                  <p className="mt-2 text-[0.95rem] text-ink/85">
                    <cite className="italic">{p.where}</cite>
                    <span className="mx-2 text-ink/35" aria-hidden="true">
                      /
                    </span>
                    <span className="font-mono text-[0.8rem] text-mute">{p.metrics}</span>
                  </p>
                  <p className="mt-2 text-[0.95rem] text-mute">{p.note}</p>
                  {p.links && p.links.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.95rem] font-medium">
                      {p.links.map((l) => (
                        <li key={l.href}>
                          <a href={l.href} target="_blank" rel="noopener" className="link inline-flex items-baseline gap-1">
                            {l.label}
                            <span aria-hidden="true" className="text-xs text-mute">
                              &#8599;
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
