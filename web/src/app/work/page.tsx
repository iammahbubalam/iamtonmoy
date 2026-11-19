import type { Metadata } from "next";
import { Header } from "@/components/header";
import { PageIntro } from "@/components/page-intro";
import { CaseRows } from "@/components/case-rows";
import { ContactBand } from "@/components/contact-band";
import { pageMetadata } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description:
    "Seven systems Mahbub Alam designed and built: multi-tenant commerce engines, a self-hosted AI examiner, a 10k-concurrent exam platform, a double-entry ERP core, and more.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <Header current="/work" />
      <main id="main">
        <PageIntro title="Work">
          <p>
            Seven production systems I architected and shipped. Each began with a concrete operational bottleneck—and
            ended with software that holds up under real traffic and financial scrutiny.
          </p>
        </PageIntro>
        <section className="pb-20 md:pb-28">
          <div className="wrap">
            <CaseRows />
          </div>
        </section>
        <ContactBand />
      </main>
    </>
  );
}
