"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mark } from "@/components/mark";
import { Chevron, Download } from "@/components/icons";
import { parts, site } from "@/content/profile";

export function SiteHeader() {
  const pathname = usePathname();
  const current = parts.find((p) => pathname === p.href || pathname.startsWith(`${p.href}/`))?.id;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md supports-[backdrop-filter]:bg-bg/75">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2.5 text-[0.9375rem] font-semibold tracking-[-0.01em]">
          <Mark />
          {site.name}
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {parts.map((p) => {
              const on = current === p.id;
              return (
                <li key={p.id}>
                  <Link
                    href={p.href}
                    aria-current={on ? "page" : undefined}
                    className={`block rounded-full px-3.5 py-1.5 text-[0.9375rem] transition-colors ${
                      on ? "bg-surface text-ink shadow-[inset_0_0_0_1px_var(--color-line)]" : "text-ink-2 hover:text-ink"
                    }`}
                  >
                    {p.nav}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-1.5 md:flex">
          <a href={site.cv} download className="btn h-9 px-3.5 text-ink-2 hover:text-ink">
            CV
          </a>
          <Link
            href="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
            className="btn btn-primary h-9 px-4 text-sm"
          >
            Start a project
          </Link>
        </div>

        {/* Mobile: a native disclosure, so the menu works before any script loads. */}
        <details key={pathname} className="group md:hidden">
          <summary className="btn btn-secondary h-9 gap-1.5 px-3.5 text-sm" aria-label="Open menu">
            Menu
            <Chevron className="size-3.5" />
          </summary>
          <div className="absolute inset-x-0 top-full border-b border-line bg-bg shadow-[0_12px_24px_-16px_rgba(17,18,20,0.25)]">
            <nav aria-label="Main" className="wrap pb-6 pt-2">
              <ul className="divide-y divide-line">
                {parts.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={p.href}
                      aria-current={current === p.id ? "page" : undefined}
                      className="flex items-baseline justify-between py-3.5"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="t-meta w-6">{p.n}</span>
                        <span className="text-lg font-medium">{p.nav}</span>
                      </span>
                      <span className="t-meta">{p.figure}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Link href="/contact" className="btn btn-primary">
                  Start a project
                </Link>
                <a href={site.cv} download className="btn btn-secondary">
                  <Download />
                  CV
                </a>
              </div>
            </nav>
          </div>
        </details>
      </div>
    </header>
  );
}
