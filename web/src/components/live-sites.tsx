import Image from "next/image";
import { liveSites } from "@/content/site";
import { shots } from "@/components/shots";

export function LiveSites() {
  return (
    <section aria-labelledby="live-h" className="py-20 md:py-28">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
          <h2 id="live-h" className="heading">
            Running right now
          </h2>
          <p className="max-w-[32rem] text-mute">
            Seven production platforms in live commercial operation—cloud infrastructure, multi-tenant retail, and AI
            studio sites serving real traffic today.
          </p>
        </div>
        <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-6">
          {liveSites.map((s, i) => (
            <li key={s.domain} className={i === 0 ? "sm:col-span-2 lg:col-span-6" : "lg:col-span-3"}>
              <a
                href={`https://${s.domain}`}
                target="_blank"
                rel="noopener"
                className="group block rounded-md focus-visible:outline-offset-4"
              >
                <span className="block overflow-hidden rounded-md border border-ink/15 bg-white shadow-xs transition-colors group-hover:border-ink/35">
                  <span
                    aria-hidden="true"
                    className="flex items-center justify-between border-b border-ink/10 bg-paper/75 px-3.5 py-2"
                  >
                    <span className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full bg-ink/20" />
                      <span className="size-2 rounded-full bg-ink/20" />
                      <span className="size-2 rounded-full bg-ink/20" />
                    </span>
                    <span className="font-mono text-[0.7rem] text-mute">https://{s.domain}</span>
                    <span className="flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-wider text-mute">
                      <span className="size-1.5 rounded-full bg-emerald-600" />
                      Live
                    </span>
                  </span>
                  <span className="block overflow-hidden bg-white">
                    <Image
                      src={shots[s.shot]}
                      alt={`Screenshot of ${s.domain}`}
                      placeholder="blur"
                      sizes={
                        i === 0
                          ? "(min-width: 1280px) 1248px, 100vw"
                          : "(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"
                      }
                      className={
                        i === 0
                          ? "aspect-[16/7] w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                          : "aspect-[16/9] w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                      }
                    />
                  </span>
                </span>

                <span className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <span className="inline-flex items-baseline gap-1.5 text-xl font-semibold underline-offset-4 group-hover:underline md:text-2xl">
                    {s.domain}
                    <span
                      aria-hidden="true"
                      className="text-base text-mute transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                    >
                      &#8599;
                    </span>
                  </span>
                  <span className="font-mono text-[0.8rem] text-mute">{s.note}</span>
                </span>
                <span className="mt-1 block text-mute">{s.what}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
