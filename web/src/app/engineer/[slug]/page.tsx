import type { Metadata } from "next";
import { Suspense } from "react";
import { SystemDetail } from "./system-detail";
import { systemBySlug, systems } from "@/content/profile";

export async function generateStaticParams() {
  return systems.filter((s) => s.slug !== "zendevz").map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/engineer/[slug]">): Promise<Metadata> {
  const s = systemBySlug((await params).slug);
  if (!s) return {};
  return { title: s.name, description: `${s.line} ${s.result}`, alternates: { canonical: `/engineer/${s.slug}` } };
}

/** Reads the slug inside the boundary, so the route's shell does not depend on one URL. */
async function Detail({ params }: Pick<PageProps<"/engineer/[slug]">, "params">) {
  return <SystemDetail slug={(await params).slug} />;
}

export default function SystemPage({ params }: PageProps<"/engineer/[slug]">) {
  return (
    <Suspense fallback={<main id="main" aria-busy="true" className="min-h-[70svh]" />}>
      <Detail params={params} />
    </Suspense>
  );
}
