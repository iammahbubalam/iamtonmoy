import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import { PageTransition } from "@/components/page-transition";
import { StoryLink } from "@/components/story-link";
import { Chapters } from "@/components/chapters";
import { LiveShowcase } from "@/components/live-showcase";
import { SectionHead } from "@/components/section-head";
import { ZendevzDiagram } from "@/components/zendevz-diagram";
import { Cta } from "@/components/cta";
import { PassArrow } from "@/components/icons";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <PageTransition>
      <main id="main" data-page="home">
        <Hero />
        <LiveShowcase />
        <Chapters />

        <section aria-labelledby="inside-title" className="wrap pb-16 md:pb-24">
          <SectionHead
            id="inside-title"
            title="Inside ZenDevz Cloud"
            meta="Seven services turn spare machines into a cloud. Select any part."
            action={
              <StoryLink href="/engineer/zendevz" className="hit group flex items-center gap-1.5 text-[0.9375rem] font-medium">
                Full architecture
                <PassArrow className="size-4" />
              </StoryLink>
            }
          />
          <div data-reveal className="mt-6 md:mt-8">
            <ZendevzDiagram scrub />
          </div>
        </section>

        <Cta />
      </main>
    </PageTransition>
  );
}
