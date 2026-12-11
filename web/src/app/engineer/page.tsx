import type { Metadata } from "next";
import { PageTransition } from "@/components/page-transition";
import { PartHeader } from "@/components/part-header";
import { Section } from "@/components/section";
import { NextPart } from "@/components/next-part";
import { SystemList } from "@/components/system-list";
import { Skills } from "@/components/skills";
import { partOf, systems } from "@/content/profile";

const part = partOf("engineer");

export const metadata: Metadata = {
  title: part.nav,
  description: `${part.lead} Four systems, from a sovereign cloud platform to a multi-organization ERP.`,
  alternates: { canonical: part.href },
};

export default function EngineerPage() {
  return (
    <PageTransition>
      <main id="main" data-page="engineer">
        <PartHeader id="engineer" />

        <Section id="systems" title="Systems" meta="Four systems I designed and built. Each one opens to the problem, the build and the result.">
          <SystemList items={systems} />
        </Section>

        <Section id="skills" title="Technical skills" meta="The large names are what I build with most. The rest I have worked with.">
          <Skills />
        </Section>

        <NextPart after="engineer" />
      </main>
    </PageTransition>
  );
}
