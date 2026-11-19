import Link from "next/link";

export type RoutePath = "/work" | "/zendevz" | "/research" | "/about" | "/contact";

const links: { href: Exclude<RoutePath, "/contact">; label: string }[] = [
  { href: "/work", label: "Work" },
  { href: "/zendevz", label: "ZenDevz" },
  { href: "/research", label: "Research" },
  { href: "/about", label: "About" },
];

export function Header({ onDark = false, current }: { onDark?: boolean; current?: RoutePath }) {
  const subtle = onDark ? "text-white/75" : "text-ink/80";

  return (
    <header className={`absolute inset-x-0 top-0 z-20 ${onDark ? "text-white" : "text-ink"}`}>
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5">
        <div className="flex items-baseline gap-3">
          <Link href="/" className="text-lg font-bold font-stretch-[118%] tracking-tight">
            Mahbub Alam
          </Link>
          <span className={`hidden font-mono text-[0.72rem] tracking-tight sm:inline ${subtle}`}>
            Systems &amp; AI · Dhaka
          </span>
        </div>

        <nav
          aria-label="Main"
          className="order-3 flex w-full items-center gap-6 text-[0.95rem] font-medium md:order-none md:w-auto md:gap-7"
        >
          {links.map((l) => {
            const active = current === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center gap-2 underline-offset-[0.35em] transition-colors ${
                  active ? "font-semibold underline decoration-2" : "hover:underline"
                }`}
              >
                {active && <span aria-hidden="true" className="size-1.5 rounded-full bg-amber" />}
                {l.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/contact"
          aria-current={current === "/contact" ? "page" : undefined}
          className={`inline-flex items-center gap-2 text-[0.95rem] font-medium ${
            current === "/contact" ? "link font-semibold decoration-2" : "link"
          }`}
        >
          {current === "/contact" && <span aria-hidden="true" className="size-1.5 rounded-full bg-amber" />}
          Start a project
        </Link>
      </div>
    </header>
  );
}
