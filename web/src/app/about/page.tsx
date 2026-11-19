import type { Metadata } from "next";
import { Header } from "@/components/header";
import { PageIntro } from "@/components/page-intro";
import { Background } from "@/components/background";
import { ContactBand } from "@/components/contact-band";
import { pageMetadata, person } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Mahbub Alam is a systems engineer, founder, and AI researcher in Dhaka. Co-founder of ZenDevz, founder of Agnos Limited, CSE graduate of United International University.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Header current="/about" />
      <main id="main">
        <PageIntro title="About">
          <p>
            I graduated in Computer Science and Engineering from United International University in Dhaka in 2024,
            winning the Capstone Project Competition. My undergraduate thesis—measuring where multilingual language
            models fail across language families—was published at Findings of ACL 2026.
          </p>
          <p className="text-mute">
            Since then I have split my focus across three fronts: peer-reviewed AI research, building a distributed cloud
            at ZenDevz, and delivering production software systems for clients through my studio, Agnos Limited. Across
            all three, the rule is the same: identify the invariant that cannot break, enforce it in architecture, and
            operate it in production.
          </p>
          <p>
            <a href={person.cv} download className="btn mt-4 border border-ink hover:bg-ink hover:text-paper">
              Download CV (PDF)
            </a>
          </p>
        </PageIntro>
        <Background />
        <ContactBand />
      </main>
    </>
  );
}
