import { PassArrow } from "@/components/icons";
import { site } from "@/content/profile";

/**
 * Where else to find him, as pills. On a phone they sit in an even two-column grid (globals.css
 * .chips), the email across both and an odd last profile across both too, so no row ends ragged.
 */
export function ProfileChips({ email = false }: { email?: boolean }) {
  const last = site.socials.length - 1;
  return (
    <ul className="chips">
      {email && (
        <li className="chip-wide">
          <a href={`mailto:${site.email}`} className="btn btn-secondary">
            {site.email}
          </a>
        </li>
      )}
      {site.socials.map((s, i) => (
        <li key={s.label} className={i === last && site.socials.length % 2 === 1 ? "chip-wide" : undefined}>
          <a href={s.href} target="_blank" rel="noopener me" className="btn btn-secondary">
            {s.label}
            <PassArrow to="up-right" className="size-3.5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
