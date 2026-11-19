import type { Metadata } from "next";
import { Header } from "@/components/header";
import { PageIntro } from "@/components/page-intro";
import { Systems } from "@/components/systems";
import { ContactBand } from "@/components/contact-band";
import { operations, pageMetadata, person, subsystems } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: "ZenDevz",
  description:
    "How ZenDevz works: a community-powered cloud serving 3,000+ users, and the seven distributed subsystems Mahbub Alam architected as co-founder.",
  path: "/zendevz",
});

export default function ZendevzPage() {
  return (
    <>
      <Header current="/zendevz" />
      <main id="main">
        <PageIntro title="ZenDevz">
          <p>
            Most compute hardware sits idle most of the day.{" "}
            <a href={person.zendevz} target="_blank" rel="noopener" className="link font-semibold">
              ZenDevz
            </a>{" "}
            turns spare machines into schedulable cloud infrastructure: contributors connect Linux or macOS nodes, and
            customers deploy managed Kubernetes and VMs across them.
          </p>
          <p className="text-mute">
            I co-founded ZenDevz in August 2025 and serve as its principal architect and core engineer—now in live
            production with 3,000+ users.
          </p>
        </PageIntro>

        <Systems />

        <section aria-labelledby="parts-h" className="py-20 md:py-28">
          <div className="wrap">
            <h2 id="parts-h" className="heading">
              Every part, in detail
            </h2>
            <div className="mt-12 border-t border-ink/25">
              {subsystems.map((s, i) => (
                <div
                  key={s.id}
                  className="grid gap-x-16 gap-y-4 border-b border-ink/25 py-9 lg:grid-cols-[1fr_1.5fr]"
                >
                  <div>
                    <p className="tabular font-mono text-[0.78rem] uppercase tracking-wider text-mute">
                      {String(i + 1).padStart(2, "0")} · {s.layer}
                    </p>
                    <h3 className="mt-1.5 text-3xl font-semibold font-stretch-[112%]">{s.name}</h3>
                    <p className="mt-1 text-mute">{s.role}</p>
                    <p className="mt-4 font-mono text-[0.78rem] leading-relaxed text-mute">{s.stack}</p>
                  </div>
                  <div>
                    <p className="max-w-[40rem] text-lg">{s.plain}</p>
                    <ul className="mt-5 max-w-[40rem] space-y-3 text-mute">
                      {s.points.map((p) => (
                        <li key={p} className="border-l-2 border-ink/20 pl-4">
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="ops-h" className="border-t border-ink/20 py-20 md:py-28">
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
            <h2 id="ops-h" className="heading">
              How it is run
            </h2>
            <ul className="border-t border-ink/20">
              {operations.map((o) => (
                <li key={o} className="max-w-[44rem] border-b border-ink/20 py-4 text-lg">
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <ContactBand />
      </main>
    </>
  );
}
