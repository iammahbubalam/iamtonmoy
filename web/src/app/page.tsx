import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import { PageTransition } from "@/components/page-transition";
import { StoryLink } from "@/components/story-link";
import { PartsGrid } from "@/components/parts-grid";
import { LiveList } from "@/components/live-list";
import { ZendevzDiagram } from "@/components/zendevz-diagram";
import { Cta } from "@/components/cta";
import { PassArrow } from "@/components/icons";
import { ScrollWords } from "@/components/scroll-text";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <PageTransition>
      <main id="main">
        <Hero />
        <PartsGrid />
        <LiveList />

        <section aria-labelledby="inside-title" className="wrap pb-16 md:pb-24">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <div>
              <h2 id="inside-title" className="t-h2">
                <ScrollWords text="Inside ZenDevz Cloud" />
              </h2>
              <p data-reveal className="t-meta mt-2" style={{ "--i": 2 } as CSSProperties}>Seven services turn spare machines into a cloud. Select any part.</p>
            </div>
            <StoryLink href="/engineer/zendevz" className="group flex items-center gap-1.5 text-[0.9375rem] font-medium">
              Full architecture
              <PassArrow className="size-4" />
            </StoryLink>
          </div>
          <div data-reveal className="mt-6 md:mt-8">
            <ZendevzDiagram scrub />
          </div>
        </section>

        <Cta />
      </main>
    </PageTransition>
  );
}
