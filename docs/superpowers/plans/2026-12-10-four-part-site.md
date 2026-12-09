# Four-part site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild `web/` as one story in four parts (Founder, Engineer, Researcher, Person), each with its own colour ground and book-style part opener.

**Architecture:** All copy and facts stay in `src/content/site.ts`, plus a new `parts` model. Shared presentational components (`Header`, `PartBand`, `ChapterHead`, `NextPart`, `Footer`) render every page from that model. Every route is statically prerendered.

**Tech Stack:** Next.js 16.4.6 App Router (cacheComponents, typed routes), React 19.3, Tailwind v4, `next/font/google` (Archivo, Source Serif 4), pnpm.

**Spec:** `docs/superpowers/specs/2026-12-10-four-part-site-design.md`

## Global Constraints

- Colours: ink #14161a, paper #f4f4f1, studio #bbbcc0, amber #f2b233, slate #171a21, chalk #1d3a31. No blue brand colour.
- Fonts: Archivo (wdth 62–125) for display and interface; Source Serif 4 for prose. No monospace font.
- Never write "hire me". No all-caps labels, no middle-dot meta strings, no arrow characters appended to link text.
- No decorative animation. The ZenDevz diagram packets stay, hidden under reduced motion.
- Roman numerals only for the four parts.
- Facts only from `site.ts`. New connective copy gets flagged in the final report.
- No commits unless the user asks.

## Review Focus

- Phone width 390px: no horizontal overflow on any route, and part bands stack the numeral above the content. Check with Playwright `scrollWidth <= innerWidth` on every route (Task 8).
- Unknown chapter slug `/engineer/nope` returns 404 (Task 5 verify).
- Old URLs from the previous build redirect (`/work/kommerz` lands on `/engineer/kommerz`) (Task 8 verify).
- Keyboard: every nav link, diagram node and form control shows visible focus on every ground, amber included. Check by tabbing on `/` and `/contact` (Task 8).
- Completeness: the home page lists every system, paper venue and role org from `site.ts`. `scripts/check-site.mjs` asserts this against the prerendered HTML (Task 8).

---

### Task 1: Content model

**Files:**
- Modify: `web/src/content/site.ts`

**Interfaces:**
- Produces: `type PartId = "founder" | "engineer" | "researcher" | "person"`.
- Produces: `parts: Part[]`, where `Part = { id: PartId; numeral: "I"|"II"|"III"|"IV"; title: string; short: string; href: "/founder"|"/engineer"|"/researcher"|"/person"; roles: {title: string; org: string; when?: string}[]; story: string; proof: string; count: string }`.
- Produces: `partOf(id: PartId): Part`.
- Produces: `systems: {name: string; slug: string; href: string; line: string; figure: string; group: WorkGroupId}[]`. This is the 7 `cases` plus ZenDevz Cloud (`slug: "zendevz"`, `href: "/engineer/zendevz"`, group `platforms`).
- Produces: `record: {org: string; role: string; when: string; part: PartId; href: string}[]`, newest first: all four roles.
- Produces: `personStory: string[]` and `next: string`.
- Updates: `principles[].href` to the new routes.

- [ ] Step 1: Add the types and data above. Founder and ZenDevz text comes from the existing `companies` and `roles` entries. Proof sentences use the spec table values.
- [ ] Step 2: Run `pnpm exec tsc --noEmit`. Expected: no errors in `site.ts`. Errors in pages still importing removed exports are fine until Task 8.

### Task 2: Foundation (tokens, fonts, header, footer, part components, redirects)

**Files:**
- Modify: `web/src/app/globals.css`, `web/src/app/layout.tsx`, `web/next.config.ts`
- Create: `web/src/components/header.tsx` (rewrite), `web/src/components/footer.tsx` (rewrite), `web/src/components/part-band.tsx`, `web/src/components/chapter-head.tsx`, `web/src/components/next-part.tsx`, `web/src/components/ground.ts`

**Interfaces:**
- Produces: `ground: Record<PartId, {bg: string; fg: string; sub: string; rule: string}>` (Tailwind class strings) in `ground.ts`.
- Produces: `Header({ part?: PartId | "contact"; tone?: "light" | "dark" })`. The bar sits on the page's opening ground. Nav lists the four parts with numerals, marks the current part with `aria-current`, and has a CV download and a "Start a project" link.
- Produces: `PartBand({ part: PartId; heading: "h1" | "h2"; children?: ReactNode })`. Full-bleed band on the part ground: sticky numeral on lg screens, title, a `<dl>` with Roles/Story/Proof, then children.
- Produces: `ChapterHead({ part: PartId; title: string; line: string; children?: ReactNode })`. Slim part-coloured opener with a breadcrumb link back to the part.
- Produces: `NextPart({ after: PartId })`. Band in the next part's ground linking to it. After `person` it links to `/contact`.
- Produces: `Footer()`, the full index: four columns of parts with every chapter link, then contacts.
- Redirects (permanent): `/work`→`/engineer`, `/work/:slug`→`/engineer/:slug`, `/zendevz`→`/engineer/zendevz`, `/publications`→`/researcher`, `/research`→`/researcher`, `/experience`→`/person`, `/about`→`/person`.

- [ ] Step 1: Replace Martian Mono with Source Serif 4 (`variable: "--font-serif"`, axes `["opsz"]`). Add a `chalk` token and a `.prose-serif` utility. Remove the hero entrance animations.
- [ ] Step 2: Write the components above.
- [ ] Step 3: Run `pnpm lint`. Expected: no errors in the new files.

### Task 3: Home

**Files:**
- Rewrite: `web/src/app/page.tsx`, `web/src/components/hero.tsx`

**Interfaces:**
- Consumes: `parts`, `systems`, `papers`, `companies`, `record`, `PartBand`, `Header`.

- [ ] Step 1: Hero on studio. It shows the name, then the three titles set large as links to `/founder`, `/engineer` and `/researcher`, each with its numeral. Then the intro sentence, "Start a project" (to `/contact`), "Download CV", and the portrait. The portrait caption links to Part IV.
- [ ] Step 2: Render four `PartBand`s. Each lists that part's chapters in full: 2 companies; 8 systems with figure; 6 papers with venue, status and title; person items (education, record, how I work). Each band ends with a "Read part N" link.
- [ ] Step 3: `pnpm build`. Expected: `/` is static (○).

### Task 4: Founder and contact

**Files:**
- Create: `web/src/app/founder/page.tsx`
- Move and restyle: `web/src/app/contact/page.tsx`, `web/src/components/contact.tsx` (amber ground, ink text)

- [ ] Step 1: `/founder` contains PartBand h1, the Agnos chapter (`#agnos`: what it is, what it builds, how a project starts, CTA) and the ZenDevz chapter (`#zendevz`: the company, contributors and customers, link to `/engineer/zendevz`), then `NextPart after="founder"`.
- [ ] Step 2: Restyle the contact form for amber. Inputs are white with an ink border, focus is an ink outline, the CTA is an ink button.
- [ ] Step 3: `pnpm build`. Expected: `/founder` and `/contact` are static.

### Task 5: Engineer, system chapters, ZenDevz chapter

**Files:**
- Create: `web/src/app/engineer/page.tsx`, `web/src/app/engineer/[slug]/page.tsx`, `web/src/app/engineer/zendevz/page.tsx`
- Restyle: `web/src/components/systems.tsx` (drop mono, caps and numbering), `web/src/components/live-sites.tsx` (drop fake browser chrome)

- [ ] Step 1: `/engineer` shows PartBand h1, the two roles with highlights, the systems in the three `workGroups`, live sites, the toolkit, then `NextPart`.
- [ ] Step 2: `/engineer/[slug]` uses `generateStaticParams` from `cases` and returns `notFound()` for unknown slugs. It has ChapterHead, screenshots, problem, what I built, result, built with, and previous/next system.
- [ ] Step 3: `/engineer/zendevz` has ChapterHead, `Systems`, every subsystem, and how it is run.
- [ ] Step 4: `pnpm build` then `curl -s -o /dev/null -w "%{http_code}" localhost:PORT/engineer/nope`. Expected: 404.

### Task 6: Researcher

**Files:**
- Create: `web/src/app/researcher/page.tsx`
- Restyle: `web/src/components/paper-list.tsx` (no mono; venue as text; status as words)

- [ ] Step 1: PartBand h1, the research assistant role, three research areas, Published and Under review lists with anchors per paper, ScholarlyArticle JSON-LD, then `NextPart`.
- [ ] Step 2: `pnpm build`. Expected: static.

### Task 7: Person

**Files:**
- Create: `web/src/app/person/page.tsx`

- [ ] Step 1: PartBand h1 (studio) with the portrait. Then the story (`personStory`), education, the full record (`record`, each row linking to its part), how I work (`principles`), what's next, contact links and CV, then `NextPart after="person"` (to contact).
- [ ] Step 2: `pnpm build`. Expected: static.

### Task 8: Cleanup and verification

**Files:**
- Delete: `web/src/app/{work,zendevz,publications,experience,about}/`, `web/src/components/{engage,section-index,contact-band,page-intro,jump-nav,rows}.tsx`
- Modify: `web/src/app/sitemap.ts`, `web/src/app/not-found.tsx`, `web/src/app/opengraph-image.tsx`
- Create: `web/scripts/check-site.mjs`

- [ ] Step 1: Write `check-site.mjs`. It reads `.next/server/app/index.html` and asserts the page contains every `systems[].name`, every paper venue, every `record[].org`, and "Download CV". It asserts no file in `.next/server/app` contains "hire me" (case-insensitive). It exits 1 on failure.
- [ ] Step 2: Delete the old files, then update the sitemap (new routes plus system slugs), not-found and OG text.
- [ ] Step 3: Run `pnpm lint && pnpm build && node scripts/check-site.mjs`. Expected: all pass.
- [ ] Step 4: Start `next start`. With Playwright at 1440 and 390, screenshot and review every route, check overflow, tab through focus, and confirm `/work/kommerz` redirects.
