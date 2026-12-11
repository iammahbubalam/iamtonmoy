"use client";

import { useEffect, useLayoutEffect, useRef, type CSSProperties, type PointerEvent } from "react";
import { usePathname } from "next/navigation";
import { StoryLink } from "@/components/story-link";
import { Mark } from "@/components/mark";
import { ThemeToggle } from "@/components/theme-toggle";
import { Chevron, Download, PassArrow } from "@/components/icons";
import { Roll } from "@/components/roll";
import { parts, site } from "@/content/profile";
import { dur, ease, prefersReducedMotion } from "@/lib/motion";

/**
 * The marker behind the current part glides from the part you were on to the one you chose.
 * FLIP: measure where it was, let React render it under the new link, then animate from the old
 * place and width to the new ones.
 */
function useGlidingPill(current: string | undefined) {
  const nav = useRef<HTMLUListElement>(null);
  const last = useRef<{ x: number; w: number } | null>(null);

  useLayoutEffect(() => {
    const list = nav.current;
    const pill = list?.querySelector<HTMLElement>("[data-pill]");
    if (!list || !pill || pill.offsetWidth === 0) {
      last.current = null;
      return;
    }
    const from = last.current;
    const box = pill.getBoundingClientRect();
    const to = { x: box.left - list.getBoundingClientRect().left, w: box.width };
    last.current = to;
    if (prefersReducedMotion()) return;
    if (from) {
      pill.animate(
        [
          { translate: `${from.x - to.x}px 0`, width: `${from.w}px` },
          { translate: "0 0", width: `${to.w}px` },
        ],
        { duration: dur.page, easing: ease.arrive },
      );
    } else {
      pill.animate([{ opacity: 0, scale: "0.9" }, { opacity: 1, scale: "1" }], { duration: dur.hover, easing: ease.arrive });
    }
  }, [current]);

  return nav;
}

/**
 * A soft marker that follows the pointer across the nav items. It slides between items while the
 * pointer moves along the bar, and appears in place (no slide) when the pointer first arrives.
 * Written straight to the DOM: a hover is not state worth a re-render.
 */
function useHoverMarker() {
  const bar = useRef<HTMLElement>(null);
  const marker = useRef<HTMLSpanElement>(null);

  const enter = (e: PointerEvent<HTMLAnchorElement>) => {
    const m = marker.current;
    const b = bar.current;
    if (!m || !b || e.pointerType !== "mouse") return;
    const item = e.currentTarget.getBoundingClientRect();
    const arriving = m.dataset.on !== "true";
    if (arriving) m.style.transition = "opacity var(--dur-hover) var(--ease-arrive)";
    m.style.translate = `${item.left - b.getBoundingClientRect().left}px 0`;
    m.style.width = `${item.width}px`;
    m.dataset.on = "true";
    if (arriving) {
      m.getBoundingClientRect(); // commit the jump before sliding is allowed again
      m.style.transition = "";
    }
  };
  const leave = () => {
    if (marker.current) marker.current.dataset.on = "false";
  };

  return { bar, marker, enter, leave };
}

export function SiteHeader() {
  const pathname = usePathname();
  const current = parts.find((p) => pathname === p.href || pathname.startsWith(`${p.href}/`))?.id;
  const nav = useGlidingPill(current);
  const { bar, marker, enter, leave } = useHoverMarker();

  // Next swaps <head> metadata on navigation, which drops a pinned theme's browser-chrome colour.
  useEffect(() => window.__applyTheme?.(), [pathname]);

  return (
    <header className="site-header sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md supports-[backdrop-filter]:bg-bg/75">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <StoryLink href="/" className="hit group flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[0.9375rem] font-semibold tracking-[-0.01em]">
          <Mark active={current ?? "person"} />
          {site.name}
        </StoryLink>

        <nav ref={bar} aria-label="Main" className="relative hidden lg:block" onPointerLeave={leave}>
          <span
            ref={marker}
            aria-hidden="true"
            className="nav-ghost absolute inset-y-0 left-0 rounded-full bg-ink/[0.05]"
          />
          <ul ref={nav} className="flex items-center gap-1">
            {parts.map((p, i) => {
              const on = current === p.id;
              return (
                <li key={p.id} style={{ "--i": i } as CSSProperties}>
                  <StoryLink
                    href={p.href}
                    aria-current={on ? "page" : undefined}
                    onPointerEnter={enter}
                    className={`relative isolate block rounded-full px-3.5 py-1.5 text-[0.9375rem] transition-colors ${
                      on ? "text-ink" : "text-ink-2 hover:text-ink"
                    }`}
                  >
                    {on && (
                      <span
                        data-pill
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 -z-10 w-full rounded-full bg-surface shadow-[inset_0_0_0_1px_var(--color-line)]"
                      />
                    )}
                    {p.nav}
                  </StoryLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header-tools hidden items-center gap-1.5 lg:flex">
          <ThemeToggle className="text-ink-2 hover:text-ink" />
          <a href={site.cv} download className="btn h-9 px-3.5 text-ink-2 hover:text-ink">
            CV
          </a>
          <StoryLink
            href="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
            data-magnetic
            className="btn btn-primary h-9 px-4 text-sm"
          >
            <Roll>Start a project</Roll>
          </StoryLink>
        </div>

        {/* Mobile: a native disclosure, so the menu works before any script loads. */}
        <div className="header-tools flex items-center gap-2 lg:hidden">
          <ThemeToggle className="btn-secondary" />
          <details key={pathname} className="menu group">
            <summary className="btn btn-secondary h-10 gap-1.5 px-4 text-sm" aria-label="Open menu">
              Menu
              <Chevron className="size-3.5" />
            </summary>
            <div className="menu-sheet absolute inset-x-0 top-full border-b border-line bg-bg shadow-[0_12px_24px_-16px_var(--color-shadow)]">
              <nav aria-label="Main" className="wrap pb-6 pt-2">
                <ul className="divide-y divide-line">
                  {parts.map((p, i) => (
                    <li key={p.id} className="menu-row" style={{ "--i": i } as CSSProperties}>
                      <StoryLink
                        href={p.href}
                        aria-current={current === p.id ? "page" : undefined}
                        className="flex items-baseline justify-between py-3.5"
                      >
                        <span className="flex items-baseline gap-3">
                          <span className="t-meta w-6">{p.n}</span>
                          <span className="text-lg font-medium">{p.nav}</span>
                        </span>
                        <PassArrow className="size-4 text-ink-3" />
                      </StoryLink>
                    </li>
                  ))}
                </ul>
                <div className="menu-row mt-4 grid grid-cols-2 gap-2" style={{ "--i": parts.length } as CSSProperties}>
                  <StoryLink href="/contact" className="btn btn-primary">
                    Start a project
                  </StoryLink>
                  <a href={site.cv} download className="btn btn-secondary">
                    <Download />
                    CV
                  </a>
                </div>
              </nav>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
