import Link from "next/link";
import { person } from "@/content/site";

export function Footer() {
  return (
    <footer className="bg-slate text-[0.95rem] text-white/70">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-white/20 py-7">
        <p>
          &copy; 2026 {person.name}. Projects are delivered through{" "}
          <a href={person.agnos} target="_blank" rel="noopener" className="link text-white">
            Agnos Limited
          </a>
          .
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {person.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener me" className="link">
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <Link href="/contact" className="link">
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
