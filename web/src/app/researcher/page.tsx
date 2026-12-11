import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { PageTransition } from "@/components/page-transition";
import { PartHeader } from "@/components/part-header";
import { Section } from "@/components/section";
import { NextPart } from "@/components/next-part";
import { PaperList } from "@/components/paper-list";
import { papers, partOf, themes } from "@/content/profile";

const part = partOf("researcher");

export const metadata: Metadata = {
  title: part.nav,
  description: `${part.lead} Six papers, including co-first authorship at ACL 2026.`,
  alternates: { canonical: part.href },
};

const scholarly = {
  "@context": "https://schema.org",
  "@graph": papers
    .filter((p) => p.status === "Published")
    .map((p) => ({
      "@type": "ScholarlyArticle",
      headline: p.title,
      author: p.authors.map((name) => ({ "@type": "Person", name })),
      isPartOf: p.where,
      datePublished: p.year,
      url: p.links?.[0]?.href,
    })),
};

export default function ResearcherPage() {
  const published = papers.filter((p) => p.status === "Published");
  const review = papers.filter((p) => p.status === "Under review");

  return (
    <PageTransition>
      <main id="main" data-page="researcher">
        <PartHeader id="researcher" />

        <Section id="areas" title="Research areas">
          <ul className="areas grid gap-px overflow-clip rounded-[14px] border border-line bg-line md:grid-cols-3">
            {themes.map((t, i) => (
              <li key={t.title} className="bg-surface p-6">
                <div data-reveal style={{ "--i": i } as CSSProperties}>
                  <p className="font-medium">{t.title}</p>
                  <p className="t-meta mt-1">{t.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="published" title="Published">
          <PaperList items={published} />
        </Section>

        <Section id="review" title="Under review">
          <PaperList items={review} />
        </Section>

        <NextPart after="researcher" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(scholarly) }} />
      </main>
    </PageTransition>
  );
}
