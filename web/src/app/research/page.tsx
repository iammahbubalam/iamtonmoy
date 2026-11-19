import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Research } from "@/components/research";
import { ContactBand } from "@/components/contact-band";
import { pageMetadata, papers, person, siteUrl } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: "Research",
  description:
    "Six 2026 papers by Mahbub Alam on multilingual LLM bias, factuality verification, and medical image segmentation, including co-first authorship in Findings of ACL 2026.",
  path: "/research",
});

const articlesJsonLd = {
  "@context": "https://schema.org",
  "@graph": papers
    .filter((p) => p.status === "Published")
    .map((p) => ({
      "@type": "ScholarlyArticle",
      headline: p.title,
      author: { "@type": "Person", name: person.name, url: siteUrl },
      isPartOf: { "@type": "Periodical", name: p.where },
      datePublished: "2026",
      description: p.note,
      ...(p.links?.[0]?.href ? { url: p.links[0].href } : {}),
    })),
};

export default function ResearchPage() {
  return (
    <>
      <Header current="/research" />
      <main id="main">
        <Research top />
        <ContactBand />
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articlesJsonLd) }} />
    </>
  );
}
