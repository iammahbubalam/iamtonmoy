import type { CSSProperties } from "react";
import { StoryLink } from "@/components/story-link";
import { Mark } from "@/components/mark";
import { SocialIcon } from "@/components/social-icons";
import { BackToTop } from "@/components/back-to-top";
import { Download } from "@/components/icons";
import { Roll } from "@/components/roll";
import { parts, site } from "@/content/profile";

const profiles = [...site.socials, site.whatsapp];
const linkClass = "link-reveal hit text-ink-2 hover:text-ink";

/**
 * Three groups and a closing bar: who he is with his profiles as icons, the story's pages, and
 * ways to reach him. Everything sits on one left edge; the icon row spans the width on a phone,
 * and from 768px the groups are three columns.
 */
export function SiteFooter() {
  return (
    <footer className="site-footer border-t border-line">
      <div className="wrap grid gap-10 py-12 md:grid-cols-12 md:gap-x-10 md:gap-y-10 md:py-16">
        <div className="md:col-span-5">
          <p className="flex items-center gap-2.5 whitespace-nowrap font-semibold tracking-[-0.01em]">
            <Mark />
            {site.name}
          </p>
          <p className="t-meta mt-3">{site.role}.</p>
          <p className="t-meta mt-1">
            Projects run through{" "}
            <a href={site.agnos} target="_blank" rel="noopener" className="link hit">
              Agnos Limited
            </a>
            .
          </p>
          <ul aria-label="Social profiles" className="social-row mt-6">
            {profiles.map((s, i) => (
              <li key={s.id} style={{ "--i": i } as CSSProperties}>
                <a
                  href={s.href}
                  target="_blank"
                  rel={s.id === "whatsapp" ? "noopener" : "noopener me"}
                  aria-label={s.label}
                  title={s.label}
                  className="social-link"
                >
                  <SocialIcon id={s.id} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="text-[0.9375rem] font-semibold">The story</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3.5 text-[0.9375rem] md:grid-cols-1">
            {parts.map((p) => (
              <li key={p.id}>
                <StoryLink href={p.href} className={linkClass}>
                  {p.nav}
                </StoryLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="text-[0.9375rem] font-semibold">Get in touch</h2>
          <ul className="mt-4 space-y-3.5 text-[0.9375rem]">
            <li>
              <a href={`mailto:${site.email}`} className={linkClass}>
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.whatsapp.href} target="_blank" rel="noopener" className={`${linkClass} inline-flex items-center gap-2`}>
                <SocialIcon id="whatsapp" className="size-4" />
                Message on WhatsApp
              </a>
            </li>
            <li>
              <a href={site.cv} download className={`${linkClass} inline-flex items-center gap-2`}>
                <Download />
                Download CV
              </a>
            </li>
          </ul>
          <div className="actions mt-6">
            <StoryLink href="/contact" data-magnetic className="btn btn-primary">
              <Roll>Start a project</Roll>
            </StoryLink>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-5 md:py-6">
          <p className="t-meta">&copy; 2026 {site.fullName}</p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
