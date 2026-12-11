import type { Metadata } from "next";
import { PageTransition } from "@/components/page-transition";
import { RevealWords, after } from "@/components/reveal-words";
import { ContactForm } from "@/components/contact-form";
import { ContactArt } from "@/components/chapter-art";
import { ProfileChips } from "@/components/profile-chips";
import { SocialIcon } from "@/components/social-icons";
import { projectSteps, site } from "@/content/profile";

export const metadata: Metadata = {
  title: "Start a project",
  description: "Send a brief. Projects are scoped, built and run through Agnos Limited.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageTransition>
      <main id="main" data-page="contact">
        <header className="wrap pb-10 pt-3 md:pb-14">
          <div
            data-scene="contact"
            className="stage page-stage grid items-center gap-8 px-6 py-8 md:gap-10 md:px-10 md:py-12 lg:grid-cols-12 lg:gap-x-12 lg:px-14 lg:py-14"
          >
            <div className="lg:col-span-6">
              <h1 className="t-h1">
                <RevealWords text="Start a project" />
              </h1>
              <p className="intro-rise t-lead mt-4 max-w-[30rem]" style={after(3)}>
                Tell me what you are building. I read every brief myself and reply with an honest read on scope and fit.
              </p>
            </div>
            <div className="intro-rise lg:col-span-6" style={after(3, 60)}>
              <ContactArt />
            </div>
          </div>
        </header>

        <div className="wrap intro-rise grid gap-8 pb-16 md:pb-24 lg:grid-cols-12 lg:gap-10" style={after(3, 90)}>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="space-y-8 lg:col-span-5">
            <div>
              <h2 className="t-h3">What happens next</h2>
              <ol className="steps-v mt-4 space-y-4">
                {projectSteps.map((s, i) => (
                  <li key={s.title} className="relative flex gap-4">
                    <span className="t-num relative grid size-7 flex-none place-items-center rounded-full bg-brand-soft text-sm font-semibold text-accent">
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
              <div className="actions mt-4">
                <a href={`mailto:${site.email}`} className="btn btn-secondary">
                  {site.email}
                </a>
                <a href={site.whatsapp.href} target="_blank" rel="noopener" className="btn btn-primary">
                  <SocialIcon id="whatsapp" className="size-4" />
                  Message on WhatsApp
                </a>
              </div>
              <div className="mt-3">
                <ProfileChips />
              </div>
              <p className="t-meta mt-5">
                Projects are delivered through{" "}
                <a href={site.agnos} target="_blank" rel="noopener" className="link hit">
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
