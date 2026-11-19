import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Contact } from "@/components/contact";
import { pageMetadata } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: "Start a project",
  description:
    "Reach out to Mahbub Alam to build a distributed backend, AI platform, or discuss a senior engineering role.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <Header onDark current="/contact" />
      <main id="main">
        <Contact />
      </main>
    </>
  );
}
