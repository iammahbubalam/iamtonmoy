# Four-part site: design

Date: 2026-12-10. Status: approved in conversation ("ok start building").

## Intent

Mahbub Alam's personal site is his personal brand and the front door to his businesses. Two kinds of visitor must act: business owners (send a project brief to Agnos Limited) and recruiters (read his experience, take the CV). He wants a story, and he wants everything he has done to count. No single project is featured over the rest.

## Agreed structure

The site is one story in four parts. Every part has the same three rows: **Roles** (titles held), **Story** (the work), **Proof** (real numbers).

| Part | Roles | Story (chapters) | Proof |
|---|---|---|---|
| I The founder | Founder, Agnos Limited; Co-founder, ZenDevz | Agnos Limited, ZenDevz (the company) | 3,000+ ZenDevz users, 7 live sites |
| II The engineer | Architect, ZenDevz; ML engineer, Metamorphosis | 8 systems: ZenDevz Cloud, Kommerz, Vocalis, Preepify, Oakebase, Codex Intelligence, Sprinklare, Amardera | 10,000 concurrent exam starts, 6,000+ learners, 1,715 ledger tests |
| III The researcher | Research assistant, Institute of Advanced Research, UIU | 6 papers in 3 research areas | Co-first author ACL 2026; 3 published, 3 under review |
| IV The person | BSc CSE UIU 2024; Capstone champion 2024 | Dhaka, how it started, how I work, what's next | The full record: every role with dates, and the CV |

Professional experience is not a separate part. Each role lives in the part where its work belongs. ZenDevz splits by title: "Co-founder" sits in Part I (the company), "Architect" in Part II (the system). The Person part carries the complete dated record for recruiters.

Nav: I Founder, II Engineer, III Researcher, IV Person, plus CV download and "Start a project".

## Goals

- Every part, every system, every paper and every role is visible from the home page and has a full place of its own.
- A business owner can reach the Agnos brief from any page in one click.
- A recruiter can see every role with dates in one place, and download the CV from any page.
- Fast: fully static, no animation library, minimal client JS.

## Non-goals

- No backend. The brief form still opens an email draft until `core/` exists.
- No blog or log.
- No new claims about his life that he has not given us (no invented anecdotes).

## Anti-goals (failure even if it works)

- Looks AI-generated or templated.
- Uses the phrase "hire me".
- Blue as a brand colour.
- Decorative animation. (The ZenDevz diagram's packets stay: he liked that section.)
- One part looks more important than another.

## Approaches considered

1. **Four grounds, book-style part openers (chosen).** Each part gets its own colour ground and a part-title band with a very large Roman numeral, like the part pages of a book. Colour does wayfinding: header, home bands, part pages and chapter pages all carry their part's colour. Boldness is spent on the numerals and grounds; everything else stays quiet.
2. **One ground, typographic only.** Restrained, but the four parts blur together and the "everything is important" structure loses its shape.
3. **Index-as-hero.** The whole contents list is the first screen. Strong on completeness, but the first screen becomes dense and loses the person.

## Design system

Colour (no blue as a brand colour):

| Token | Hex | Use |
|---|---|---|
| ink | #14161a | text on light grounds |
| paper | #f4f4f1 | reading ground for chapter bodies |
| studio | #bbbcc0 | Part IV and the hero. Taken from the portrait's backdrop, so he stands in the page. |
| amber | #f2b233 | Part I ground; also the action colour (Start a project) and focus |
| slate | #171a21 | Part II ground; the ZenDevz diagram |
| chalk | #1d3a31 | Part III ground: a chalkboard green for research |

Type:
- Archivo (variable, width 62–125) for display, headings and interface. The width axis is the display device: part numerals and titles at 125%.
- Source Serif 4 (variable, optical size) for story text: the prose of every part and chapter.
- No monospace. No all-caps labels, no middle-dot meta strings, no arrows appended to link text.

Layout:
- Left-aligned, asymmetric 12-column grid. In part bands the numeral holds the left third; content holds the right two-thirds.
- On desktop the numeral is sticky while its part scrolls past, so you always know which part you are in.
- Roman numerals are used only for the four parts (a real sequence). Systems and papers are not numbered.

## Pages

- `/`: hero (studio grey, portrait, the three titles set large and linking to their parts, intro, two actions), then four part bands. Each band has the numeral, title, Roles/Story/Proof, and the complete list of that part's chapters.
- `/founder`: opener plus Agnos Limited (what it is, who it serves, what it builds, how to start) and ZenDevz (the company, linking to its system chapter).
- `/engineer`: opener, both roles with highlights, all 8 systems in three groups, the live sites, and the toolkit.
- `/engineer/[slug]`: 7 system chapters (problem, what I built, result, built with, screenshots).
- `/engineer/zendevz`: ZenDevz Cloud chapter with the interactive diagram, every subsystem, and how it is run.
- `/researcher`: opener, the research assistant role, research areas, and all 6 papers in full.
- `/person`: opener with portrait, story, education, the full dated record, how I work, what's next, and contact links.
- `/contact`: the project brief, on amber (the Founder part's colour, since briefs go to Agnos).
- Every part page ends with a band to turn to the next part, in that part's colour.
- Footer: the complete index of all four parts plus contact details.
- Old routes redirect: `/work` to `/engineer`, `/work/:slug` to `/engineer/:slug`, `/zendevz` to `/engineer/zendevz`, `/publications` and `/research` to `/researcher`, `/experience` and `/about` to `/person`.

## Content rules

- All facts come from `src/content/site.ts`, which already matches the CV and his confirmed details.
- New connective copy (part stories, the Person story) is drafted from those facts only, and flagged to him for review.

## Left to the builder

Exact spacing, the type scale steps, component boundaries, and the mobile layout of part bands (numeral above content).
