import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { LiveSites } from "@/components/live-sites";
import { Engage } from "@/components/engage";
import { Systems } from "@/components/systems";
import { CaseRows } from "@/components/case-rows";
import { ContactBand } from "@/components/contact-band";

const title = "Mahbub Alam: engineer, founder, AI researcher";
const description =
  "I design distributed backends, operate the cloud infrastructure beneath them, and publish AI research. Co-founder of ZenDevz, founder of Agnos Limited, co-first author at ACL 2026.";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    title,
    description,
    url: "/",
    siteName: "Mahbub Alam",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@iammahbubalam",
  },
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <LiveSites />
        <Engage />
        <Systems more />
        <section aria-labelledby="work-h" className="py-20 md:py-28">
          <div className="wrap">
            <h2 id="work-h" className="heading">
              Selected work
            </h2>
            <p className="mt-6 max-w-[38rem] text-mute">
              Every system started with an operational bottleneck and an owner who needed it solved cleanly in
              production.
            </p>
            <div className="mt-12">
              <CaseRows limit={3} />
            </div>
            <Link href="/work" className="link mt-8 inline-block font-semibold">
              See all seven case studies
            </Link>
          </div>
        </section>
        <ContactBand />
      </main>
    </>
  );
}
