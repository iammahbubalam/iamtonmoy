import type { Metadata } from "next";
import { PageTransition } from "@/components/page-transition";
import { RevealWords, after } from "@/components/reveal-words";
import { ContactForm } from "@/components/contact-form";
import { PassArrow } from "@/components/icons";
import { projectSteps, site } from "@/content/profile";

export const metadata: Metadata = {
  title: "Start a project",
  description: "Send a brief. Projects are scoped, built and run through Agnos Limited.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageTransition>
      <main id="main" className="wrap pb-16 pt-10 md:pb-24 md:pt-16">
        <h1 className="t-h1">
          <RevealWords text="Start a project" />
        </h1>
        <p className="intro-rise t-lead mt-4 max-w-[36rem]" style={after(3)}>
          Tell me what you are building. I read every brief myself and reply with an honest read on scope and fit.
        </p>

        <div className="intro-rise mt-10 grid gap-8 md:mt-12 lg:grid-cols-12 lg:gap-10" style={after(3, 90)}>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="space-y-8 lg:col-span-5">
            <div>
              <h2 className="t-h3">What happens next</h2>
              <ol className="mt-4 space-y-4">
                {projectSteps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="t-num grid size-7 flex-none place-items-center rounded-full bg-brand-soft text-sm font-semibold text-accent">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block font-medium">{s.title}</span>
                      <span className="t-meta block">{s.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="border-t border-line pt-8">
              <h2 className="t-h3">Or reach me directly</h2>
              <ul className="mt-4 space-y-2 text-[0.9375rem]">
                <li>
                  <a href={`mailto:${site.email}`} className="link">
                    {site.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${site.phoneHref}`} className="link">
                    {site.phone}
                  </a>
                </li>
              </ul>
              <ul className="mt-4 flex flex-wrap gap-2">
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener me" className="btn btn-secondary h-9 px-3.5 text-sm">
                      {s.label}
                      <PassArrow to="up-right" className="size-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="t-meta mt-5">
                Projects are delivered through{" "}
                <a href={site.agnos} target="_blank" rel="noopener" className="link">
                  Agnos Limited
                </a>
                .
              </p>
            </div>
          </aside>
        </div>
      </main>
    </PageTransition>
  );
}
