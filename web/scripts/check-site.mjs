// Checks the prerendered site after `pnpm build`. Exits 1 on any failure.
// Run: node scripts/check-site.mjs
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

const root = join(import.meta.dirname, "..", ".next", "server", "app");
const failures = [];

async function html(route) {
  const file = route === "/" ? "index.html" : `${route.slice(1)}.html`;
  try {
    const raw = await readFile(join(root, file), "utf8");
    // Decode the handful of entities React emits so assertions read naturally.
    return raw.replace(/&amp;/g, "&").replace(/&#x27;|&rsquo;/g, "'");
  } catch {
    failures.push(`missing prerendered page: ${route}`);
    return "";
  }
}

// Visible text: headings are split into one span per word for the first-load reveal.
const visible = (html) => html.replace(/<[^>]+>/g, "");

function expectAll(where, text, needles) {
  const shown = visible(text);
  for (const n of needles) if (!text.includes(n) && !shown.includes(n)) failures.push(`${where}: missing "${n}"`);
}

/** The page's one <h1>, as a reader sees it. */
function h1(text) {
  const all = [...text.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)];
  if (all.length !== 1) return `(${all.length} h1 elements)`;
  return visible(all[0][1]).replace(/\s+/g, " ").trim();
}

const systems = [
  "ZenDevz Cloud",
  "Kommerz",
  "Vocalis",
  "Preepify",
  "Oakebase",
  "Codex Intelligence",
  "Sprinklare",
  "Amardera",
];
const venues = ["ACL 2026", "AIR 2026", "IJIS 2026", "EAAI 2026", "IEEE TBD 2026", "CAIS 2026"];
const orgs = ["Agnos Limited", "ZenDevz", "Metamorphosis", "Institute of Advanced Research"];
const venuesShort = ["ACL", "AIR", "IJIS", "EAAI", "IEEE TBD", "CAIS"];
const parts = ["The founder", "The engineer", "The researcher", "The person"];
const slugs = ["kommerz", "vocalis", "preepify", "oakebase", "codex-intelligence", "sprinklare", "amardera"];

// Home: every part, every system, every paper, every role org, both actions.
const home = await html("/");
expectAll("/", home, [...parts, ...systems, ...venues, ...orgs, "Download CV", "Start a project"]);

// Part pages exist and carry their own content.
expectAll("/founder", await html("/founder"), ["The founder", "Agnos Limited", "ZenDevz"]);
expectAll("/engineer", await html("/engineer"), ["The engineer", "Metamorphosis", ...systems]);
expectAll("/researcher", await html("/researcher"), ["The researcher", ...venuesShort]);
expectAll("/person", await html("/person"), ["The person", ...orgs, "United International University", "Download CV"]);
expectAll("/contact", await html("/contact"), ["Start a project"]);

// Each page reads as one heading, whole words with single spaces, after the reveal split.
const headings = { "/founder": "The founder", "/engineer": "The engineer", "/researcher": "The researcher", "/person": "The person", "/contact": "Start a project", "/engineer/kommerz": "Kommerz", "/engineer/codex-intelligence": "Codex Intelligence", "/engineer/zendevz": "ZenDevz Cloud" };
for (const [route, want] of Object.entries(headings)) {
  const got = h1(await html(route));
  if (got !== want) failures.push(`${route}: h1 reads "${got}", want "${want}"`);
}
expectAll("/engineer/zendevz", await html("/engineer/zendevz"), ["Zenager", "zctl", "Znet"]);
for (const s of slugs) await html(`/engineer/${s}`);

// Every record link on /person lands on an anchor that exists on its part page.
const person = await html("/person");
for (const [, page, anchor] of person.matchAll(/href="(\/[a-z]+)#([a-z-]+)"/g)) {
  if (!(await html(page)).includes(`id="${anchor}"`)) failures.push(`/person links to ${page}#${anchor}, which is missing`);
}

// A role is told once per page: in the part header, which opens to its detail.
for (const [route, highlight] of [
  ["/engineer", "Built the retrieval system behind Codex Intelligence"],
  ["/researcher", "Trained few-shot segmentation networks in PyTorch"],
]) {
  const page = await html(route);
  expectAll(route, page, [highlight]);
  if (/<section[^>]*id="roles?"/.test(page)) failures.push(`${route}: repeats its roles in a second section`);
}

// Old routes must be gone (they redirect in next.config.ts).
for (const old of ["work", "zendevz", "publications", "experience", "about"]) {
  const entries = await readdir(root);
  if (entries.includes(`${old}.html`)) failures.push(`old route still prerendered: /${old}`);
}

// Dark mode: every page sets its theme before first paint and offers the switch.
for (const route of ["/", "/founder", "/engineer", "/researcher", "/person", "/contact", "/engineer/zendevz"]) {
  const page = await html(route);
  if (!page.includes('localStorage.getItem("theme")')) failures.push(`${route}: no theme script in <head>`);
  if (!page.includes('aria-label="Switch colour theme"')) failures.push(`${route}: no theme switch`);
}

// A dynamic page reads its params inside <Suspense>, never at the top: an async default export
// ties the route's shell to one URL and raises Next's "URL data outside of Suspense" error in dev.
{
  const appDir = join(import.meta.dirname, "..", "src", "app");
  const pages = [];
  const scan = async (dir, dynamic) => {
    for (const e of await readdir(dir, { withFileTypes: true })) {
      const p = join(dir, e.name);
      if (e.isDirectory()) await scan(p, dynamic || /^\[.+\]$/.test(e.name));
      else if (dynamic && e.name === "page.tsx") pages.push(p);
    }
  };
  await scan(appDir, false);
  for (const file of pages) {
    const src = await readFile(file, "utf8");
    if (/export\s+default\s+async\s+function/.test(src))
      failures.push(`${file.slice(appDir.length)}: async page awaits params outside <Suspense>`);
  }
}

// Banned copy and typographic tells, across every prerendered page.
async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.name.endsWith(".html")) out.push(p);
  }
  return out;
}
for (const file of await walk(root)) {
  const text = await readFile(file, "utf8");
  const name = file.slice(root.length);
  if (/hire me/i.test(text)) failures.push(`${name}: contains "hire me"`);
  // No sign-off slogans ("Made in Dhaka", "Built with love", "Crafted in ...").
  const slogan = text.match(/\b(made|built|crafted|designed|handmade)\s+(in|with)\s+(love|care|dhaka|bangladesh)\b/i);
  if (slogan) failures.push(`${name}: sign-off slogan "${slogan[0]}"`);
  // The footer signs off with name and role only; where he is lives in the hero and the bio.
  if (/Dhaka|Bangladesh/.test(text.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? "")) failures.push(`${name}: footer mentions the location`);
  if (/uppercase/.test(text)) failures.push(`${name}: uses an all-caps label`);
  if (/font-mono/.test(text)) failures.push(`${name}: uses a monospace label`);
}

if (failures.length) {
  console.error(`FAIL (${failures.length})\n- ${failures.join("\n- ")}`);
  process.exit(1);
}
console.log("PASS: site checks");
