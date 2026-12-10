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
  ["/engineer", "/engineer/kommerz", ["nav-forward"]],
  ["/engineer/kommerz", "/engineer#systems", ["nav-back"]],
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

const tokenNames = ["--ease-arrive", "--ease-leave", "--ease-swap", "--dur-press", "--dur-hover", "--dur-open", "--dur-page", "--dur-intro"];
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
  check(/class="mark-hop/.test(home), "home: the mark has no hover step");
  const person = readFileSync(built("person.html"), "utf8");
  check(/class="record /.test(person) && (person.match(/rec-dot/g) ?? []).length >= 4, "person: the record has no timeline rail and dots");
  const chapter = readFileSync(built("engineer/kommerz.html"), "utf8");
  check(/read-progress/.test(chapter), "system chapter: no reading progress line");
  check(/hero-portrait/.test(home), "home: portrait has no scroll depth hook");
} else {
  fail.push("No build output: run pnpm build first");
}

if (fail.length) {
  console.error(`check-motion: ${fail.length} failure(s)\n - ${fail.join("\n - ")}`);
  process.exit(1);
}
console.log(`check-motion: PASS (${cases.length} direction cases, ${keyframes.length} keyframes, ${files.length} components)`);
