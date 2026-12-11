import { StoryLink } from "@/components/story-link";
import { Mark } from "@/components/mark";
import { parts, site } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="wrap grid gap-10 py-12 md:grid-cols-12 md:py-16">
        <div className="md:col-span-5">
          <p className="flex items-center gap-2.5 whitespace-nowrap font-semibold tracking-[-0.01em]">
            <Mark />
            {site.name}
          </p>
          <p className="t-meta mt-3 max-w-[18rem]">
            {site.role}.
          </p>
          <a href={`mailto:${site.email}`} className="link hit mt-4 inline-block text-[0.9375rem]">
            {site.email}
          </a>
        </div>

        <nav aria-label="Footer" className="md:col-span-4">
          <p className="t-meta">The story</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-3 text-[0.9375rem]">
            {parts.map((p) => (
              <li key={p.id}>
                <StoryLink href={p.href} className="link-reveal hit text-ink-2 hover:text-ink">
                  {p.nav}
                </StoryLink>
              </li>
            ))}
            <li>
              <StoryLink href="/contact" className="link-reveal hit text-ink-2 hover:text-ink">
                Start a project
              </StoryLink>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="t-meta">Elsewhere</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-3 text-[0.9375rem]">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener me" className="link-reveal hit text-ink-2 hover:text-ink">
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a href={site.cv} download className="link-reveal hit text-ink-2 hover:text-ink">
                CV
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap border-t border-line py-6">
        <p className="t-meta">&copy; 2026 {site.fullName}</p>
      </div>
    </footer>
  );
}
