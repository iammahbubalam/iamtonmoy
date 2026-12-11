// Motion system checks: one set of curves and durations, compositor-only keyframes, reduced motion
// honoured everywhere, page transitions wired on every page, story direction correct.
// Run: node scripts/check-motion.mjs   (the built-output checks need `pnpm build` first)
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { travel } from "../src/lib/story.ts";
import { ease } from "../src/lib/motion.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const fail = [];
const check = (ok, msg) => ok || fail.push(msg);

// --- Story direction: forward through the story slides one way, back the other. ---
const cases = [
  ["/", "/engineer", ["nav-forward"]],
  ["/researcher", "/founder", ["nav-back"]],
  ["/engineer", "/engineer/rokomferi", ["nav-forward"]],
  ["/engineer/rokomferi", "/engineer#systems", []],
  ["/engineer/rokomferi", "/engineer", ["nav-back"]],
  ["/person", "/contact", ["nav-forward"]],
  ["/contact", "/", ["nav-back"]],
  ["/founder/", "/engineer?x=1", ["nav-forward"]],
  ["/engineer", "/engineer", []],
  ["/nope", "/", []],
];
for (const [from, to, want] of cases) {
  const got = travel(from, to);
  check(JSON.stringify(got) === JSON.stringify(want), `travel(${from}, ${to}) = ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);
}

// --- CSS ---
const css = readFileSync(join(root, "src/app/globals.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

/** Every block whose header matches `re`, with brace matching: [{ head, body, start, end }]. */
function blocks(src, re) {
  const out = [];
  for (const m of src.matchAll(re)) {
    const open = src.indexOf("{", m.index);
    let depth = 0;
    let i = open;
    for (; i < src.length; i++) {
      if (src[i] === "{") depth++;
      else if (src[i] === "}" && --depth === 0) break;
    }
    out.push({ head: src.slice(m.index, open).trim(), body: src.slice(open + 1, i), start: m.index, end: i + 1 });
  }
  return out;
}

const tokenNames = ["--ease-arrive", "--ease-leave", "--ease-swap", "--ease-sheet", "--dur-press", "--dur-hover", "--dur-open", "--dur-page", "--dur-intro"];
const tokenBlock = blocks(css, /:root\s*(?=\{)/g).find((b) => b.body.includes("--ease-arrive"));
check(tokenBlock, "globals.css: no :root block defines the motion tokens");
for (const t of tokenNames) check(tokenBlock?.body.includes(`${t}:`), `globals.css: motion token ${t} missing`);
const cssArrive = tokenBlock?.body.match(/--ease-arrive:\s*([^;]+);/)?.[1].trim();
check(cssArrive === ease.arrive, `motion.ts ease.arrive (${ease.arrive}) differs from globals.css --ease-arrive (${cssArrive})`);
check(/--default-transition-duration:\s*var\(--dur-hover\)/.test(css), "Tailwind transition utilities must default to --dur-hover");
check(/--default-transition-timing-function:\s*var\(--ease-arrive\)/.test(css), "Tailwind transition utilities must default to --ease-arrive");

const reduced = blocks(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*(?=\{)/g);
check(reduced.length > 0, "globals.css: no prefers-reduced-motion block");
const reducedBody = reduced.map((b) => b.body).join("\n");
check(/\*[^{]*\{[^}]*animation-duration:[^;]*!important[^}]*transition-duration:[^;]*!important/s.test(reducedBody), "reduced motion: universal rule must zero animation and transition durations");
check(/::view-transition-group\(\*\)[^{]*\{[^}]*animation:\s*none/s.test(reducedBody), "reduced motion: view transitions must not animate");

const keyframes = blocks(css, /@keyframes\s+[\w-]+\s*(?=\{)/g);
const allowed = new Set(["opacity", "transform", "translate", "scale", "rotate", "clip-path", "filter", "stroke-dashoffset", "border-bottom-color"]);
for (const k of keyframes) {
  for (const [, prop] of k.body.matchAll(/([a-z-]+)\s*:/g)) {
    check(allowed.has(prop), `${k.head}: animates "${prop}", which is not compositor-friendly`);
  }
}

// Outside the token block, keyframes and the reduced-motion block, timing comes from tokens only.
let rest = css;
for (const b of [tokenBlock, ...keyframes, ...reduced].filter(Boolean).sort((a, b) => b.start - a.start)) {
  rest = rest.slice(0, b.start) + rest.slice(b.end);
}
const rawTiming = (v) =>
  v
    .replace(/var\([^)]*\)/g, "")
    .split(/[\s,]+/)
    .some((t) => /^\d*\.?\d+m?s$/.test(t) || /^(ease|ease-in|ease-out|ease-in-out|step-start|step-end)$/.test(t) || /^(cubic-bezier|steps|linear)\(/.test(t));
for (const [, prop, value] of rest.matchAll(/(?:^|[;{\s])((?:transition|animation)(?:-duration|-timing-function)?)\s*:\s*([^;}]+)/g)) {
  check(!rawTiming(value), `globals.css: "${prop}: ${value.trim()}" uses raw timing; use the --ease-* and --dur-* tokens`);
}

// The first-load reveal only runs while the head script marks the document as just loaded.
for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  const [, sel, body] = m;
  if (/\.intro-/.test(sel) && /animation/.test(body)) {
    check(/\[data-intro\]/.test(sel), `intro animation outside [data-intro]: ${sel.trim()}`);
  }
}

// Scroll-linked motion is opt-in: only under prefers-reduced-motion: no-preference. The header
// rule is a colour change, not motion, so it may run everywhere.
const calm = blocks(css, /@media\s*\(prefers-reduced-motion:\s*no-preference\)\s*(?=\{)/g);
const inside = (i, bs) => bs.some((b) => i > b.start && i < b.end);
for (const m of css.matchAll(/(?<!\()animation-timeline:\s*([^;{}]+);/g)) {
  const before = css.slice(0, m.index);
  const open = before.lastIndexOf("{");
  const sel = before.slice(Math.max(before.lastIndexOf("}", open), before.lastIndexOf("{", open - 1)) + 1, open).trim();
  if (sel === ".site-header") continue;
  check(inside(m.index, calm), `scroll-linked animation outside prefers-reduced-motion: no-preference: ${sel}`);
}
check(calm.length > 0, "globals.css: no prefers-reduced-motion: no-preference block for scroll-linked motion");

// The pointer-following light is for a mouse or trackpad only.
const fine = blocks(css, /@media\s*\(hover:\s*hover\)\s*and\s*\(pointer:\s*fine\)\s*(?=\{)/g);
for (const m of css.matchAll(/\[data-light[^\]]*\][^{,]*[{,]/g)) {
  check(inside(m.index, fine), `[data-light] rule outside (hover: hover) and (pointer: fine): ${m[0]}`);
}
check(fine.length > 0, "globals.css: no (hover: hover) and (pointer: fine) block for the pointer light");

// Every scroll hook the markup uses has a scroll-linked rule, inside the opt-in block.
check(tokenBlock?.body.includes("--ease-scrub:"), "globals.css: motion token --ease-scrub missing (easing along a scroll range)");
const scrollRules = calm.flatMap((b) =>
  [...b.body.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter(([, , body]) => /animation-timeline:/.test(body)).map(([, sel]) => sel.trim()),
);
const hooks = [".sw-word", "[data-reveal]", ".rule::", ".frame-move img", ".ra-word", ".dg-scrub .dg-node", ".dg-scrub .dg-edge", ".cta-band", ".trace", ".hero-copy", ".chapter-art", ".social-row", ".live-url", ".step-bar", ".step-badge", ".venue-stamp", ".bullet-dot", ".steps-v", ".principles", ".skill-row > dt", ".stage-copy", ".stage-art"];
for (const h of hooks) {
  check(scrollRules.some((s) => s.includes(h)), `globals.css: no scroll-linked rule for ${h}`);
}
// Hover: the rolled label is a silent copy, the magnet and the card's edge light are pointer-only.
check(/\.roll::after\s*\{[^}]*content:\s*attr\(data-text\)\s*\/\s*""/.test(css), '.roll::after must copy the label silently: content: attr(data-text) / ""');
check(/\[data-magnetic\]/.test(css) && [...css.matchAll(/\[data-magnetic\]/g)].every((m) => inside(m.index, fine)), "[data-magnetic] rules must sit inside (hover: hover) and (pointer: fine)");
check(/\[data-light\]::after\s*\{[^}]*mask-composite:\s*exclude/.test(css), "[data-light]::after: no edge light (a ring masked to the border)");
check(/\.trace-packet[^{]*\{[^}]*display:\s*none/.test(reducedBody), "reduced motion: CTA trace packets must be hidden");

// --- Source ---
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const deps = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies });
for (const lib of ["framer-motion", "motion", "gsap", "animejs", "@react-spring/web", "react-spring", "lottie-web", "aos"]) {
  check(!deps.includes(lib), `package.json: animation library "${lib}" is not allowed; motion is CSS and the View Transitions API`);
}

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const files = walk(join(root, "src")).filter((f) => f.endsWith(".tsx"));
for (const f of files) {
  const rel = relative(root, f);
  const src = readFileSync(f, "utf8");
  if (rel !== "src/components/story-link.tsx") {
    check(!/from "next\/link"/.test(src), `${rel}: import StoryLink, not next/link, so every navigation carries its story direction`);
  }
  check(!/\b(duration-\d|ease-(in|out|in-out|linear)\b)/.test(src), `${rel}: raw Tailwind duration/ease class; use the motion tokens`);
  check(!/group-hover:-?translate-x-0\.5/.test(src), `${rel}: arrow nudge; use <PassArrow>, which passes through on hover`);
}

for (const f of files.filter((f) => f.endsWith("/page.tsx"))) {
  const rel = relative(root, f);
  const src = readFileSync(f, "utf8");
  const detail = join(dirname(f), "system-detail.tsx");
  const wrapped = src.includes("<PageTransition") || (existsSync(detail) && readFileSync(detail, "utf8").includes("<PageTransition"));
  check(wrapped, `${rel}: page content is not wrapped in <PageTransition>`);
}

const layout = readFileSync(join(root, "src/app/layout.tsx"), "utf8");
check(/introScript/.test(layout), "layout.tsx: the first-load marker script (introScript) is not in <head>");
check(/<PointerLight\s*\/>/.test(layout), "layout.tsx: <PointerLight /> is not mounted");
const pointer = readFileSync(join(root, "src/components/pointer-light.tsx"), "utf8");
check(/data-magnetic/.test(pointer) && /prefersReducedMotion\(\)/.test(pointer), "pointer-light.tsx: magnetic buttons missing, or not off for reduced motion");

// Signal traces: the hero circuit, the packet on section rules, the next-part lines.
const readSrc = (p) => (existsSync(join(root, p)) ? readFileSync(join(root, p), "utf8") : "");
check(/--color-trace:\s*light-dark\(/.test(css), "globals.css: --color-trace token missing (traces on the page)");
check(/\.circuit-trace\s*\{[^}]*stroke-dasharray:\s*1/.test(css), ".circuit-trace must draw in by dash (stroke-dasharray: 1)");
for (const p of [".circuit-packet", ".next-packet"]) {
  check(new RegExp(`${p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[^{]*\\{[^}]*display:\\s*none`).test(reducedBody), `reduced motion: ${p} must be hidden`);
}
const circuit = readSrc("src/components/hero-circuit.tsx");
check(circuit.startsWith('"use client"'), "hero-circuit.tsx: missing, or not a client component");
check(/ResizeObserver/.test(circuit), "hero-circuit.tsx: must re-route when the hero resizes");
check(/IntersectionObserver/.test(circuit) && /pauseAnimations\(\)/.test(circuit), "hero-circuit.tsx: packets must pause while the hero is off screen");
const circuitCode = circuit.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
check(/offsetLeft/.test(circuitCode) && !/getBoundingClientRect/.test(circuitCode), "hero-circuit.tsx: measure layout boxes (offset*), not transformed rects; the hero moves on scroll");
const heroSrc = readSrc("src/components/hero.tsx");
check(/<HeroCircuit\s*\/>/.test(heroSrc), "hero.tsx: <HeroCircuit /> is not mounted");
check(/class(Name)?="rule-packet"/.test(readSrc("src/components/section.tsx")), "section.tsx: the rule has no packet");
check(/@keyframes rule-packet\s*\{[^@]*translate:\s*-100%/.test(css), "@keyframes rule-packet must carry the packet along the rule (translate from -100%)");
check(/\.rule-packet::after\s*\{[^}]*animation:\s*rule-packet/.test(css), ".rule-packet::after must run rule-packet on the rule's timeline");
check(/\.rule-packet\s*\{[^}]*overflow:\s*clip/.test(css), ".rule-packet must clip its packet (overflow: clip, never hidden)");
check(/next-trace/.test(readSrc("src/components/next-part.tsx")), "next-part.tsx: no traces leading to the arrow");

// The mark: assembles on first load, its green square glides to the current part and rings on
// landing, tours the four squares on hover.
const markSrc = readSrc("src/components/mark.tsx");
check(/mark-x/.test(markSrc) && /mark-dot/.test(markSrc) && /mark-ping/.test(markSrc), "mark.tsx: the green square must be a moving tile (mark-x, mark-dot) with a landing ping (mark-ping)");
check(/key=\{active\}/.test(markSrc), "mark.tsx: the landing ping must replay when the part changes (key={active})");
check(/<Mark active=\{current \?\? "person"\} \/>/.test(readSrc("src/components/site-header.tsx")), "site-header.tsx: the header mark must show the current part");
check(/\.mark-dot\s*\{[^}]*transition:\s*translate/.test(css) && /\.mark-x\s*\{[^}]*transition:\s*translate/.test(css), "the mark's green square must glide between parts (x then y)");
check(/@keyframes mark-tour-x\s*\{[^@]*var\(--x3\)/.test(css) && /@keyframes mark-tour-y\s*\{[^@]*var\(--y3\)/.test(css), "mark tour keyframes must route through all four squares (--x1..--x3, --y1..--y3)");
check(/\.group:hover \.mark-x\s*\{[^}]*animation:\s*mark-tour-x/.test(css), "hover: the mark's green square must tour the four squares");
check(/:root\[data-intro\] \.site-header \.mark-tile\s*\{[^}]*animation/.test(css), "first load: the header mark must assemble");
check(/\.mark-ping[^{]*\{[^}]*display:\s*none/.test(reducedBody), "reduced motion: the mark's landing ping must be hidden");
check(!/mark-hop/.test(css), "globals.css: the old mark-hop is replaced by the tour");

// Skills and numbers: names rise as their row is reached, hovering one dims the others; a proof
// number rolls like an odometer (digits stacked in CSS, none in the DOM), settled on arrival.
check(/className="skill-row /.test(readSrc("src/components/skills.tsx")) && /<Skills\s*\/>/.test(readSrc("src/app/engineer/page.tsx")), "engineer: skills rows missing");
check(/\.skill-major:has\(\.skill:hover\)\s+\.skill:not\(:hover\)/.test(css), "skills: hovering a technology must dim the others in its row");
check(/\.skill-major:has/.test(css) && [...css.matchAll(/\.skill-major:has/g)].every((m) => inside(m.index, fine) || /@media\s*\(hover:\s*hover\)/.test(css.slice(Math.max(0, m.index - 400), m.index))), "skills: the hover dimming belongs to hover-capable devices");
check(/\.odo-col::before\s*\{[^}]*content:\s*"0\\A 1\\A 2\\A 3\\A 4\\A 5\\A 6\\A 7\\A 8\\A 9"/.test(css), ".odo-col::before must stack the digits 0 to 9 in CSS content");
check(/\.odo-col::before\s*\{[^}]*translate:\s*0 calc\(var\(--d\)\s*\*\s*-10%\)/.test(css), ".odo-col::before must rest on its digit: translate 0 calc(var(--d) * -10%)");
check(/@keyframes odo-roll\s*\{\s*from\s*\{\s*translate:\s*0 0/.test(css), "@keyframes odo-roll must start at the digit 0");
check(calm.some((b) => /\.odo-col::before\s*\{[^}]*animation:\s*odo-roll[^;}]*backwards/.test(b.body) && /animation-delay:\s*calc\([^;}]*var\(--i/.test(b.body)), "the odometer must roll on a clock, digit by digit, inside the no-preference block");
check(calm.some((b) => /:root\[data-intro\]\s+\.odo-col::before\s*\{[^}]*animation-delay/.test(b.body)), "the odometer must start later on first load, while the title is still arriving");
check(!/odo-now|view-timeline:\s*--odo/.test(css), "the odometer rolls on a clock, not on a scroll timeline");
const odo = readSrc("src/components/odometer.tsx");
check(/role="img"/.test(odo) && /aria-label=\{value\}/.test(odo), "odometer.tsx: the number must be readable (role=img, aria-label)");

// The home stage: his three roles turn in one line on a clock (translate only, one word at a time),
// the four chapters stack as they arrive where the screen is tall enough to hold them, and their
// drawings run traffic that stops for reduced motion.
check(tokenBlock?.body.includes("--dur-cycle:"), "globals.css: motion token --dur-cycle missing (one full turn of the roles line)");
check(/@keyframes role-cycle\s*\{[^@]*translate:\s*0 -25%[^@]*translate:\s*0 -50%[^@]*translate:\s*0 -75%/.test(css), "@keyframes role-cycle must step the track through four lines (0, -25%, -50%, -75%)");
check(calm.some((b) => /\.hero-roles-track\s*\{[^}]*animation:\s*role-cycle var\(--dur-cycle\)[^;}]*infinite/.test(b.body)), "the roles line must turn on a clock inside the no-preference block (animation: role-cycle var(--dur-cycle) … infinite)");
check(/\.hero-roles-window\s*\{[^}]*display:\s*none/.test(reducedBody) && /\.hero-roles-static\s*\{[^}]*(position:\s*static|clip:\s*auto|width:\s*auto)/.test(reducedBody), "reduced motion: the roles line stops turning and states all three roles at once");
const tall = blocks(css, /@media\s*\(min-height:\s*[\d.]+(?:rem|px)\)\s*(?=\{)/g);
check(tall.some((b) => /\.chapter\s*\{[^}]*position:\s*sticky/.test(b.body)), "chapters stack (position: sticky) only where the screen is tall enough: inside an (min-height: …) block");
const outsideTall = tall.reduce((acc, b) => acc.replace(b.body, ""), css);
check(!/\.chapter\s*\{[^}]*position:\s*sticky/.test(outsideTall), "chapters must not stick on short screens: a stuck card taller than the screen hides its end");
check(/\.chap-packet[^{]*\{[^}]*display:\s*none/.test(reducedBody), "reduced motion: the chapter drawings' packets must be hidden");
check(/\.chapter-art[^{]*\{[^}]*animation:\s*draw/.test(css), "chapter drawings must draw in (animation: draw) as they arrive");


// One-line name: the hero's name never wraps, and its size follows its column (container query units).
check(/\.hero-name\s*\{[^}]*white-space:\s*nowrap/.test(css), ".hero-name must not wrap (white-space: nowrap): the name is one line everywhere");
check(/\.hero-name\s*\{[^}]*font-size:[^;}]*cqi/.test(css) || /\.hero-name\s*\{[^}]*font-size:\s*var\(--name-size/.test(css), ".hero-name: its size must follow the column's width (cqi), so one line always fits");
check(/\.hero-copy\s*\{[^}]*container-type:\s*inline-size/.test(css), ".hero-copy must be the size container the name is fitted to (container-type: inline-size)");

// Button groups on a phone: an .actions group is a single column of full-width buttons, a .chips
// group an even two-column grid; both are components (never beating a utility on the same element).
{
  const layer = blocks(css, /@layer\s+components\s*(?=\{)/g).map((b) => b.body).join("\n");
  check(/\.actions\s*\{[^}]*display:\s*grid/.test(layer), ".actions must be a grid on a phone, inside @layer components");
  check(/\.actions\s*>\s*\.btn\s*\{[^}]*width:\s*100%/.test(layer), ".actions > .btn must fill its column on a phone");
  check(/\.chips\s*\{[^}]*grid-template-columns:\s*repeat\(2/.test(layer), ".chips must be two even columns on a phone");
  check(/@media\s*\(min-width:\s*40rem\)\s*\{\s*\.actions\s*\{[^}]*display:\s*flex/.test(layer), ".actions must become a row from 40rem up");
}

// The hero's words lift away on scroll only where the stage is wide; on a phone the buttons stay put.
{
  const m = [...css.matchAll(/\.hero-copy\s*\{[^}]*animation:\s*hero-leave/g)];
  const wide = blocks(css, /@media\s*\(min-width:\s*1024px\)\s*(?=\{)/g);
  check(m.length > 0 && m.every((x) => wide.some((b) => x.index > b.start && x.index < b.end)), ".hero-copy: hero-leave only inside @media (min-width: 1024px); on a phone the buttons must not fade away");
}

// Each page moves in its own way. A stage names its scene (data-scene); every scene has rules of its
// own, and each leans on at least one keyframe no other scene uses.
{
  const scenes = ["home", "founder", "engineer", "researcher", "person", "system", "contact"];
  const named = {};
  const words = new Set(["linear", "infinite", "both", "backwards", "forwards", "alternate", "alternate-reverse", "normal", "none", "ease", "reverse", "running", "paused"]);
  for (const scene of scenes) {
    const names = new Set();
    for (const m of css.matchAll(new RegExp(`([^{}]*\\[data-scene="${scene}"\\][^{}]*)\\{([^{}]*)\\}`, "g"))) {
      for (const [, v] of m[2].matchAll(/(?:^|[;\s])animation(?:-name)?\s*:\s*([^;]+)/g)) {
        for (const part of v.split(/,(?![^()]*\))/)) {
          const tok = part.trim().split(/\s+(?![^()]*\))/).find((t) => /^[a-z][\w-]*$/.test(t) && !words.has(t));
          if (tok) names.add(tok);
        }
      }
    }
    named[scene] = names;
    check(names.size > 0, `globals.css: the "${scene}" scene has no animation of its own ([data-scene="${scene}"] …)`);
  }
  for (const scene of scenes) {
    const others = new Set(scenes.filter((s) => s !== scene).flatMap((s) => [...named[s]]));
    check([...named[scene]].some((n) => !others.has(n)), `globals.css: the "${scene}" scene reuses only keyframes other scenes use; each page needs one of its own`);
    for (const n of named[scene]) check(keyframes.some((k) => k.head === `@keyframes ${n}`), `globals.css: the "${scene}" scene runs @keyframes ${n}, which is not defined`);
  }
  // Scene loops run only for people who allow motion.
  for (const m of css.matchAll(/([^{}]*\[data-scene="[^"]*"\][^{}]*)\{([^{}]*animation[^{}]*)\}/g)) {
    check(inside(m.index, calm) || /\[data-intro\]/.test(m[1]), `scene animation outside prefers-reduced-motion: no-preference: ${m[1].trim()}`);
  }
  check(/\.chap-mail[^{]*\{[^}]*display:\s*none/.test(reducedBody), "reduced motion: the contact drawing's traffic (.chap-mail) must be hidden");
}

// The one centred composition (the home hero) uses .center-sm below 768px: text centres and boxes that
// carry a max-width centre with auto margins. Everything else keeps its left edge.
{
  const layer = blocks(css, /@layer\s+components\s*(?=\{)/g).map((b) => b.body).join("\n");
  const phone = blocks(layer, /@media\s*\(max-width:\s*767px\)\s*(?=\{)/g).map((b) => b.body).join("\n");
  check(/\.center-sm\s*\{[^}]*text-align:\s*center/.test(phone), ".center-sm must centre text below 768px, inside @layer components");
  check(/\.center-sm\s*>\s*[^{]*\{[^}]*margin-inline:\s*auto/.test(phone), ".center-sm children must centre their own box (margin-inline: auto)");
  // The footer's profile marks span the width on a phone (first at the left edge, last at the right), then sit left from 768px.
  check(/\.social-row\s*\{[^}]*justify-content:\s*space-between/.test(layer), ".social-row must spread across the width on a phone (justify-content: space-between)");
  check(/@media\s*\(min-width:\s*768px\)\s*\{\s*\.social-row\s*\{[^}]*justify-content:\s*start/.test(layer), ".social-row must sit at the start from 768px up");
  // The contact steps are one left-aligned timeline at every width: the line runs down from each badge.
  check(!/\.steps-v\s*>\s*li:not\(:last-child\)::before\s*\{[^}]*left:\s*50%/.test(css), ".steps-v connector must run from the badge, not down the middle");
}

// Page bodies move in their own ways, too. <main data-page="X"> names the page; each page's body has
// rules of its own, with a keyframe no other page uses. All inside the opt-in block, and any
// scroll-linked one needs animation-timeline support (the content is simply there without it).
{
  const pages = ["home", "founder", "engineer", "researcher", "person", "system", "contact"];
  const words = new Set(["linear", "infinite", "both", "backwards", "forwards", "alternate", "alternate-reverse", "normal", "none", "ease", "reverse", "running", "paused"]);
  const named = {};
  for (const page of pages) {
    const names = new Set();
    for (const m of css.matchAll(new RegExp(`([^{}]*\\[data-page="${page}"\\][^{}]*)\\{([^{}]*)\\}`, "g"))) {
      check(inside(m.index, calm) || !/animation/.test(m[2]), `[data-page="${page}"] animates outside prefers-reduced-motion: no-preference: ${m[1].trim()}`);
      for (const [, v] of m[2].matchAll(/(?:^|[;\s])animation(?:-name)?\s*:\s*([^;]+)/g)) {
        for (const part of v.split(/,(?![^()]*\))/)) {
          const tok = part.trim().split(/\s+(?![^()]*\))/).find((t) => /^[a-z][\w-]*$/.test(t) && !words.has(t));
          if (tok) names.add(tok);
        }
      }
    }
    named[page] = names;
    check(names.size > 0, `globals.css: the "${page}" page body has no animation of its own ([data-page="${page}"] …)`);
  }
  for (const page of pages) {
    const others = new Set(pages.filter((p) => p !== page).flatMap((p) => [...named[p]]));
    check([...named[page]].some((n) => !others.has(n)), `globals.css: the "${page}" page body reuses only keyframes other pages use; each page needs one of its own`);
    for (const n of named[page]) check(keyframes.some((k) => k.head === `@keyframes ${n}`), `globals.css: the "${page}" page runs @keyframes ${n}, which is not defined`);
  }
  // Scroll-driven body rules wait for support.
  const supportsView = blocks(css, /@supports\s*\(animation-timeline:\s*view\(\)\)[^{]*(?=\{)/g);
  for (const m of css.matchAll(/([^{}]*\[data-page="[^"]*"\][^{}]*)\{([^{}]*animation-timeline[^{}]*)\}/g)) {
    check(supportsView.some((b) => m.index > b.start && m.index < b.end), `[data-page] scroll-linked rule outside @supports (animation-timeline: view()): ${m[1].trim()}`);
  }
}

// Depth and craft. Moving between story parts covers one page with the next (a sheet that rises or
// drops in the direction of travel) while the old page steps back; cards lean to a mouse; buttons
// catch a glint; a list dims what the pointer is not on; the stage's two halves drift at their own
// speeds; the header arrives piece by piece. All of it for people who allow motion.
{
  const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => ({ sel: m[1].trim(), body: m[2], index: m.index }));
  const pick = (needle) => rules.filter((r) => r.sel.includes(needle));
  const animNames = (rs) => rs.flatMap((r) => [...r.body.matchAll(/(?:^|[;\s])animation(?:-name)?\s*:\s*([^;]+)/g)].flatMap((m) => m[1].split(/,(?![^()]*\))/).map((p) => p.trim().split(/\s+/)[0])));
  const kf = (name) => keyframes.find((k) => k.head === `@keyframes ${name}`)?.body ?? "";

  // 1. The cover transition.
  for (const [dir, sheet] of [["nav-forward", "cover-up"], ["nav-back", "cover-down"]]) {
    check(animNames(pick(`::view-transition-new(.${dir})`)).includes(sheet), `page transition: the page arriving on .${dir} must run @keyframes ${sheet} (a sheet covering the old page)`);
    check(animNames(pick(`::view-transition-old(.${dir})`)).includes("recede-away"), `page transition: the page leaving on .${dir} must run @keyframes recede-away (steps back under the sheet)`);
    check(pick(`::view-transition-new(.${dir})`).some((r) => /background:\s*var\(--color-bg\)/.test(r.body)), `page transition: the page arriving on .${dir} needs an opaque background (--color-bg), or the old page shows through it`);
    check(pick(`::view-transition-new(.${dir})`).some((r) => /mix-blend-mode:\s*normal/.test(r.body)) && pick(`::view-transition-old(.${dir})`).some((r) => /mix-blend-mode:\s*normal/.test(r.body)), `page transition: .${dir} snapshots must blend normally (the default plus-lighter would brighten the overlap)`);
  }
  check(/clip-path:\s*inset\(100(%|svh)[^)]*round/.test(kf("cover-up")) && /clip-path:\s*inset\(0[^)]*\)/.test(kf("cover-up")), "@keyframes cover-up must open a rounded sheet from the bottom (clip-path: inset(100% 0 0 0 round …) to inset(0))");
  check(/clip-path:\s*inset\([^)]*100%[^)]*round/.test(kf("cover-down")), "@keyframes cover-down must open a rounded sheet from the top (clip-path: inset(0 0 100% 0 round …))");
  check(/(scale|transform):[^;]*0?\.9\d?/.test(kf("recede-away")) && /filter:\s*brightness/.test(kf("recede-away")), "@keyframes recede-away must step the old page back and dim it (scale, filter: brightness)");
  check(animNames(pick("::view-transition-new(.page-arrive)")).includes("fade"), "page transition: content that streams in without a direction still arrives by fading");

  // 2. Cards lean to the pointer: only a mouse, only if motion is allowed, and the script agrees.
  const tilts = pick("[data-tilt]");
  check(tilts.length > 0, "globals.css: no [data-tilt] rule (cards that lean to the pointer)");
  for (const r of tilts) {
    check(inside(r.index, fine) && inside(r.index, calm), `[data-tilt] rule outside (hover: hover) and (pointer: fine) and prefers-reduced-motion: no-preference: ${r.sel}`);
  }
  check(tilts.some((r) => /rotateX\(/.test(r.body) && /rotateY\(/.test(r.body) && /perspective\(/.test(r.body)), "[data-tilt] must turn in perspective (rotateX, rotateY)");
  const pl = readFileSync(join(root, "src/components/pointer-light.tsx"), "utf8");
  check(/data-tilt/.test(pl) && /--tx/.test(pl) && /--ty/.test(pl), "pointer-light.tsx: must feed [data-tilt] surfaces the pointer's place (--tx, --ty)");
  check(/still/.test(pl.slice(pl.indexOf("data-tilt") - 200, pl.indexOf("data-tilt") + 400)), "pointer-light.tsx: tilt must stay off for reduced motion");

  // 3. Buttons catch a glint on hover.
  check(pick(".btn::after").some((r) => inside(r.index, fine) && /content:/.test(r.body)), ".btn::after (the glint) must sit inside (hover: hover) and (pointer: fine)");
  check(pick(".btn:hover::after").some((r) => /animation:\s*sheen\b/.test(r.body)), ".btn:hover::after must run @keyframes sheen");
  check(/translate:/.test(kf("sheen")), "@keyframes sheen must sweep with translate");
  check(pick(".btn").some((r) => /^\.btn$/.test(r.sel) && /overflow:\s*(clip|hidden)/.test(r.body)), ".btn must clip its glint (overflow: clip)");

  // 4. A list dims what the pointer is not on.
  check(pick(".panel:has(").some((r) => inside(r.index, fine) && /opacity:/.test(r.body)), "lists: .panel:has(… :hover) must dim the other rows (inside hover: hover and pointer: fine)");

  // 5. The stage's copy and drawing drift at their own speeds as the page scrolls away.
  for (const [hook, name] of [[".stage-copy", "drift-near"], [".stage-art", "drift-far"]]) {
    const rs = pick(hook).filter((r) => /animation-timeline:\s*scroll\(root\)/.test(r.body));
    check(rs.length > 0 && rs.every((r) => inside(r.index, calm)), `${hook}: needs a scroll(root) rule inside prefers-reduced-motion: no-preference`);
    check(animNames(rs).includes(name) && kf(name).includes("translate"), `${hook}: must run @keyframes ${name} (translate)`);
  }

  // 6. The header arrives piece by piece on a first load.
  const headerIn = pick(":root[data-intro] .site-header");
  check(animNames(headerIn).includes("nav-drop") && /opacity/.test(kf("nav-drop")) && /translate/.test(kf("nav-drop")), "first load: header links must drop in (:root[data-intro] .site-header … nav-drop)");

  // 7. The brief form assembles field by field as it is scrolled to (contact), and the 404 reveals its heading.
  check(pick('[data-page="contact"] form').some((r) => /animation:\s*field-in/.test(r.body) && /animation-timeline:\s*view\(\)/.test(r.body) && inside(r.index, calm)), 'contact: the form\'s fields must rise in as they are scrolled to (field-in, view(), inside prefers-reduced-motion: no-preference)');
  check(/@keyframes field-in/.test(css), "globals.css: @keyframes field-in is not defined");
  check(/RevealWords/.test(readFileSync(join(root, "src/app/not-found.tsx"), "utf8")), "not-found.tsx: the heading must reveal word by word like every other title");

  // 8. Reduced motion hides what only moves: the glint.
  check(/\.btn::after[^{]*\{[^}]*display:\s*none/.test(reducedBody), "reduced motion: the button glint must be hidden");
}

// The footer's small touches answer a mouse or trackpad: icons lift, the back-to-top arrow rises.
{
  const hover = blocks(css, /@media\s*\(hover:\s*hover\)\s*(?=\{)/g).map((b) => b.body).join("\n");
  check(/\.social-link/.test(hover), "footer: .social-link needs a hover/focus response inside (hover: hover)");
  check(/\.to-top/.test(hover), "footer: .to-top needs a hover response inside (hover: hover)");
  check(/\.footer-icons\s+\.social-link/.test(css) || /\.social-row\s+\.social-link/.test(css), "footer: the icon row's links share one class system (.social-link)");
}

// The chapters recede: as the next card slides over a stuck one, the stuck one steps back (scale and
// dim), driven by the next card's view timeline. Only where cards stick, only for those who allow motion.
{
  check(/@keyframes recede\s*\{[^@]*scale:\s*0\.9\d?[^@]*filter:\s*brightness/.test(css), "@keyframes recede must scale a stuck card down and dim it (scale, filter: brightness)");
  const rec = calm.flatMap((b) => blocks(b.body, /@supports[^{]*(?=\{)/g)).flatMap((b) => blocks(b.body, /@media\s*\(min-height:[^)]*\)\s*(?=\{)/g));
  const body = rec.map((b) => b.body).join("\n");
  check(/\.chapters\s*\{[^}]*timeline-scope:\s*--ch1,\s*--ch2,\s*--ch3/.test(body), ".chapters must scope the chapters' view timelines (timeline-scope: --ch1, --ch2, --ch3)");
  for (const k of [1, 2, 3]) {
    check(new RegExp(`\\.chapter:nth-child\\(${k + 1}\\)\\s*\\{[^}]*view-timeline:\\s*--ch${k}\\s+block`).test(body), `chapter ${k + 1} must define view-timeline --ch${k}`);
    check(new RegExp(`\\.chapter:nth-child\\(${k}\\)\\s+\\.chapter-card\\s*\\{[^}]*animation-timeline:\\s*--ch${k}`).test(body), `chapter ${k} must recede on the next card's timeline --ch${k}`);
  }
}

// Small typographic and native-UI details.
check(/h1,\s*h2,\s*h3\s*,?[^{]*\{[^}]*text-wrap:\s*balance/.test(css) || /\.t-lead[^{]*\{[^}]*text-wrap:\s*balance/.test(css), "typography: headings and leads must balance their lines (text-wrap: balance)");
check(/\bp\b[^{]*\{[^}]*text-wrap:\s*pretty/.test(css), "typography: paragraphs must avoid one-word last lines (text-wrap: pretty)");
check(/scrollbar-color:/.test(css) && /scrollbar-width:\s*thin/.test(css), "the page scrollbar must follow the theme (scrollbar-color, scrollbar-width: thin)");
check(/accent-color:\s*var\(--color-brand\)/.test(css) && /caret-color:\s*var\(--color-accent\)/.test(css), "form controls and the text caret must take the brand green (accent-color, caret-color)");
check(/\.group:hover \.tag\s*\{[^}]*transition-delay:\s*calc\(var\(--i/.test(css), "cards: their tags must light in a cascade on hover");

// Smooth scrolling (Lenis): wheel and trackpad only, off for reduced motion, native anchors and touch.
check(deps.includes("lenis"), "package.json: lenis is not a dependency");
const smoothPath = join(root, "src/components/smooth-scroll.tsx");
const smooth = existsSync(smoothPath) ? readFileSync(smoothPath, "utf8") : "";
check(smooth.startsWith('"use client"'), "smooth-scroll.tsx: missing, or not a client component");
check(/from "lenis"/.test(smooth), "smooth-scroll.tsx: does not use Lenis");
check(/prefersReducedMotion\(\)/.test(smooth) && /addEventListener\("change"/.test(smooth), "smooth-scroll.tsx: must stay off under reduced motion and follow the setting when it changes");
check(/\.destroy\(\)/.test(smooth), "smooth-scroll.tsx: the Lenis instance is never destroyed");
check(!/anchors:\s*true/.test(smooth) && !/syncTouch:\s*true/.test(smooth), "smooth-scroll.tsx: anchor jumps stay native (the skip link must move focus) and touch stays native");
check(/allowNestedScroll:\s*true/.test(smooth), "smooth-scroll.tsx: nested scroll boxes must scroll natively (allowNestedScroll: true)");
check(/stopInertiaOnNavigate:\s*true/.test(smooth), "smooth-scroll.tsx: momentum must stop when a link is clicked (stopInertiaOnNavigate: true)");
check(/<SmoothScroll\s*\/>/.test(layout), "layout.tsx: <SmoothScroll /> is not mounted");
check(/import "lenis\/dist\/lenis\.css"/.test(layout), "layout.tsx: lenis/dist/lenis.css is not imported");

// --- Built output ---
const built = (p) => join(root, ".next/server/app", p);
if (existsSync(built("index.html"))) {
  const home = readFileSync(built("index.html"), "utf8");
  check(/class="intro-word"/.test(home), "home: headline is not split for the first-load reveal");
  check(/dataset\.intro/.test(home), "home: first-load marker script missing from <head>");
  const eng = readFileSync(built("engineer.html"), "utf8");
  check(/class="intro-word"/.test(eng), "engineer: part title is not split for the first-load reveal");
  check(/data-light/.test(home) && /data-light/.test(eng), "home, engineer: cards carry no pointer light");
  check(/class="pass pass-/.test(home), "home: arrows do not pass through on hover");
  check(/class="mark-dot/.test(home) && (home.match(/class="mark-tile/g) ?? []).length >= 4, "home: the mark has no moving green square over its four tiles");
  const person = readFileSync(built("person.html"), "utf8");
  check(/class="record /.test(person) && (person.match(/rec-dot/g) ?? []).length >= 4, "person: the record has no timeline rail and dots");
  const chapter = readFileSync(built("engineer/rokomferi.html"), "utf8");
  check(/read-progress/.test(chapter), "system chapter: no reading progress line");
  check(/hero-portrait/.test(home), "home: portrait has no scroll depth hook");
  // Scroll: titles rise word by word, blocks cascade in, the diagram assembles, the CTA opens with traces.
  for (const [hook, re] of [
    ["hero-copy", /class="hero-copy/],
    ["scroll words", /class="sw-word"/],
    ["reveals", /data-reveal/],
    ["diagram build", /dg-scrub/],
    ["CTA band", /cta-band/],
    ["CTA traces", /class="trace /],
    ["magnetic buttons", /data-magnetic/],
    ["rolled labels", /class="roll"/],
  ]) {
    check(re.test(home), `home: no ${hook}`);
  }
  for (const [hook, re] of [
    ["section rule", /class="rule /],
    ["scroll words", /class="sw-word"/],
    ["reveals", /data-reveal/],
  ]) {
    check(re.test(eng), `engineer: no ${hook}`);
  }
  check(/frame-move/.test(chapter), "system chapter: its screenshot has no moving frame");
  check((person.match(/class="ra-word"/g) ?? []).length >= 40, "person: the story is not set for read-along");
  check(/data-tilt/.test(home), "home: no card leans to the pointer (data-tilt)");
  check(/data-tilt/.test(person), "person: no card leans to the pointer (data-tilt)");
  check(/class="[^"]*stage-copy/.test(eng) && /class="[^"]*stage-art/.test(eng), "engineer: the stage's copy and drawing carry no drift hooks");

  // A view timeline follows the nearest scroll container, and overflow: hidden makes one. A hook
  // under such an ancestor is tied to a box that never scrolls, so it sits frozen. Use overflow-clip.
  const voids = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
  const traps = (html) => {
    const out = [];
    const stack = [];
    const re = /<(script|style)\b[^>]*>[\s\S]*?<\/\1>|<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/g;
    for (const m of html.matchAll(re)) {
      const [, , close, tag, attrs = ""] = m;
      if (!tag) continue;
      if (close) {
        const i = stack.findLastIndex((e) => e.tag === tag);
        if (i >= 0) stack.length = i;
        continue;
      }
      const cls = attrs.match(/\bclass="([^"]*)"/)?.[1] ?? "";
      const hook = /\bdata-reveal\b/.test(attrs) || /\b(sw-mask|ra-word|frame-move|dg-scrub|cta-band|rec-dot)\b/.test(cls);
      if (hook && stack.some((e) => e.scroller)) out.push(`<${tag} class="${cls.slice(0, 50)}">`);
      if (!voids.has(tag) && !attrs.trimEnd().endsWith("/")) {
        stack.push({ tag, scroller: /\boverflow(-[xy])?-(hidden|auto|scroll)\b/.test(cls) });
      }
    }
    return out;
  };
  // Unlayered CSS beats Tailwind utilities, so a class here that sets display would override
  // `hidden` / `md:hidden` on the same element. Such classes belong in @layer components.
  let unlayered = css;
  for (const b of blocks(css, /@layer\s+[\w-]+\s*(?=\{)/g).sort((a, b) => b.start - a.start)) {
    unlayered = unlayered.slice(0, b.start) + unlayered.slice(b.end);
  }
  const displayClasses = new Set(
    [...unlayered.matchAll(/(?:^|[{}])\s*\.([\w-]+)\s*\{([^{}]*)\}/g)].filter(([, , body]) => /(^|;)\s*display\s*:/.test(body)).map(([, c]) => c),
  );
  const displayUtil = /^(?:[\w-]+:)*(hidden|block|inline-block|inline|flex|inline-flex|grid|inline-grid|contents)$/;

  for (const page of ["index", "founder", "engineer", "researcher", "person", "engineer/zendevz", "engineer/rokomferi"]) {
    const html = readFileSync(built(`${page}.html`), "utf8");
    const found = traps(html);
    check(found.length === 0, `${page}: ${found.length} scroll hook(s) inside an overflow-hidden/auto box, frozen: ${[...new Set(found)].slice(0, 3).join(" ")}`);
    const clashes = new Set();
    for (const [, cls] of html.matchAll(/\bclass="([^"]*)"/g)) {
      const list = cls.split(/\s+/);
      const own = list.find((c) => displayClasses.has(c));
      const util = list.find((c) => displayUtil.test(c));
      if (own && util) clashes.add(`.${own} + ${util}`);
    }
    check(clashes.size === 0, `${page}: unlayered display overrides Tailwind display utilities: ${[...clashes].join(", ")}`);
  }

  const builtCss = walk(join(root, ".next/static"))
    .filter((f) => f.endsWith(".css"))
    .map((f) => readFileSync(f, "utf8"))
    .join("\n");
  check(/html\.lenis/.test(builtCss), "built CSS: the Lenis stylesheet is missing");
  check(/class="hero-circuit\b/.test(home), "home: the hero circuit is not rendered");
  check(/class="rule-packet"/.test(eng), "engineer: section rules carry no packet");
} else {
  fail.push("No build output: run pnpm build first");
}

if (fail.length) {
  console.error(`check-motion: ${fail.length} failure(s)\n - ${fail.join("\n - ")}`);
  process.exit(1);
}
console.log(`check-motion: PASS (${cases.length} direction cases, ${keyframes.length} keyframes, ${files.length} components)`);
