import type { CSSProperties } from "react";
import { site, type SocialId } from "@/content/profile";
import { SocialIcon } from "@/components/social-icons";

/* The longest name does not fit two to a row on the narrowest phone beside its icon. */
const short: Partial<Record<SocialId, string>> = { scholar: "Scholar" };

/**
 * Where else to find him, as pills with the brand mark. On a phone they sit in an even two-column
 * grid (globals.css .chips), the email across both and an odd last profile across both too, so no
 * row ends ragged.
 */
export function ProfileChips({ email = false, whatsapp = false }: { email?: boolean; whatsapp?: boolean }) {
  const items = whatsapp ? [...site.socials, site.whatsapp] : site.socials;
  const last = items.length - 1;
  return (
    <ul className="chips">
      {email && (
        <li className="chip-wide">
          <a href={`mailto:${site.email}`} className="btn btn-secondary">
            {site.email}
          </a>
        </li>
      )}
      {items.map((s, i) => (
        <li key={s.id} className={i === last && items.length % 2 === 1 ? "chip-wide" : undefined} style={{ "--i": i } as CSSProperties}>
          <a
            href={s.href}
            target="_blank"
            rel={s.id === "whatsapp" ? "noopener" : "noopener me"}
            className="btn btn-secondary"
          >
            <SocialIcon id={s.id} className="size-4" />
            {short[s.id] ?? s.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
