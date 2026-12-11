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

// The engineer part keeps four systems: the ones that are complex and his own.
const systems = ["ZenDevz Cloud", "Oakebase", "Preepify", "Rokomferi"];
const venues = ["ACL 2026", "AIR 2026", "IJIS 2026", "EAAI 2026", "IEEE TBD 2026", "CAIS 2026"];
const orgs = ["Agnos Limited", "ZenDevz", "Metamorphosis", "Institute of Advanced Research"];
const venuesShort = ["ACL", "AIR", "IJIS", "EAAI", "IEEE TBD", "CAIS"];
const parts = ["The founder", "The engineer", "The researcher", "The person"];
const slugs = ["oakebase", "preepify", "rokomferi"];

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
const headings = { "/founder": "The founder", "/engineer": "The engineer", "/researcher": "The researcher", "/person": "The person", "/contact": "Start a project", "/engineer/rokomferi": "Rokomferi", "/engineer/oakebase": "Oakebase", "/engineer/preepify": "Preepify", "/engineer/zendevz": "ZenDevz Cloud" };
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

// The engineer part: four systems and skills where the major technologies are the large type.
// No web design list, no screenshot tiles, no company sites.
{
  const eng = await html("/engineer");
  const home2 = await html("/");
  const links = new Set([...eng.matchAll(/href="\/engineer\/([a-z-]+)"/g)].map((m) => m[1]));
  const want = ["zendevz", "oakebase", "preepify", "rokomferi"];
  if (links.size !== want.length || want.some((w) => !links.has(w))) failures.push(`/engineer: systems must be exactly ${want.join(", ")}; found ${[...links].join(", ")}`);
  if (!/Multi-organization ERP/.test(eng)) failures.push('/engineer: Oakebase must read as a "Multi-organization ERP"');
  for (const id of ["live", "web"]) if (new RegExp(`<section[^>]*id="${id}"`).test(eng)) failures.push(`/engineer: no "${id}" section; company sites are not listed here`);
  if (/deltaflowlab|vectordynamic|valancis|Web design/i.test(eng)) failures.push("/engineer: company sites and a web design list do not belong here");

  const skills = eng.match(/<section id="skills"[\s\S]*?<\/section>/)?.[0] ?? "";
  if (!skills) failures.push("/engineer: no Technical skills section");
  const rows = [...skills.matchAll(/<div class="skill-row[^"]*"[\s\S]*?<\/ul>\s*(?:<p class="skill-also[^"]*">([^<]*)<\/p>)?/g)];
  if (rows.length < 8) failures.push(`/engineer: skills need at least 8 areas, found ${rows.length}`);
  const major = (skills.match(/class="skill"/g) ?? []).length;
  const also = rows.reduce((n, r) => n + (r[1] ? r[1].split(",").length : 0), 0);
  if (major > 40) failures.push(`/engineer: ${major} major technologies is a flood; keep it to 40 or fewer`);
  if (major + also > 90) failures.push(`/engineer: ${major + also} technologies is a flood; keep it to 90 or fewer`);
  for (const [i, r] of rows.entries()) {
    const n = (r[0].match(/class="skill"/g) ?? []).length;
    if (n < 1 || n > 5) failures.push(`/engineer: skills area ${i + 1} marks ${n} major technologies; mark 1 to 5`);
  }
  if (/class="tag/.test(skills)) failures.push("/engineer: skills are set in type, not in tags");
  const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  for (const t of ["Go", "Java", "Python", "TypeScript", "Spring Boot", "gRPC", "PostgreSQL", "Redis", "Kubernetes", "AWS", "Terraform", "Docker", "WireGuard", "GitHub Actions", "Prometheus", "PyTorch", "Next.js", "React"]) {
    if (!new RegExp(`class="skill"[^>]*>(?:<span[^>]*>){2}${esc(t)}<`).test(skills)) failures.push(`/engineer: ${t} must be a major technology`);
  }

  // Company sites are not products: the home page lists only what he built and runs.
  if (/deltaflowlab|vectordynamic|valancis/i.test(home2)) failures.push("/: company sites are not listed");
  for (const d of ["zendevz.com", "rokomferi.com"]) if (!home2.includes(`https://${d}`)) failures.push(`/: the live list must carry ${d}`);
}

// Numbers: the only proof figures are the two he stands behind, ZenDevz's 3,500+ current users and
// Oakebase's test count. Every other statistic stays out. Dates, GPA and step markers are not proof.
{
  // Tags become spaces, so numbers in neighbouring elements (a tag, a drawing's year) are not read as one.
  const strip = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<address[\s\S]*?<\/address>/g, "").replace(/<[^>]+>/g, " ");
  const allowed = new Set(["3,500+", "1,715", "539", "1,176", "3.62", "4.00"]);
  const pages = ["/", "/founder", "/engineer", "/engineer/zendevz", "/engineer/oakebase", "/engineer/preepify", "/engineer/rokomferi", "/person"];
  for (const route of pages) {
    const page = await html(route);
    // The odometer reads its value from aria-label, so look at both.
    const text = strip(page) + " " + [...page.matchAll(/aria-label="(\d[^"]*)"/g)].map((m) => m[1]).join(" ");
    const stray = new Set();
    for (const [t] of text.matchAll(/\d[\d,.]*\+?/g)) {
      const bare = t.replace(/[.,]$/, "");
      if (/^(19|20)\d\d$/.test(bare) || allowed.has(bare) || /^\d$/.test(bare)) continue;
      stray.add(bare);
    }
    if (stray.size) failures.push(`${route}: statistics that are not his two proofs: ${[...stray].join(", ")}`);
    const counted = text.match(/\b\d\s+(companies|company|systems|papers|roles|products|subsystems|services)\b/i);
    if (counted) failures.push(`${route}: a count as a statistic: "${counted[0]}"`);
  }
  const proofs = [["/founder", "3,500+"], ["/engineer", "3,500+"], ["/engineer", "1,715"], ["/engineer/zendevz", "3,500+"], ["/engineer/oakebase", "1,715"]];
  for (const [route, v] of proofs) if (!(await html(route)).includes(`aria-label="${v}"`)) failures.push(`${route}: the proof ${v} is missing`);
}

// The hero names one company and what he did there; it does not list a status or a city.
{
  const home3 = await html("/");
  const hero = home3.match(/<section[^>]*class="wrap relative grid[\s\S]*?<\/section>/)?.[0] ?? "";
  if (!/ZenDevz/.test(hero)) failures.push("home hero: must name ZenDevz");
  const said = visible(hero).replace(/\s+/g, " ");
  for (const w of ["sovereign cloud platform", "distributed", "decentralized", "democratized"]) if (!said.includes(w)) failures.push(`home hero: ZenDevz must read as a sovereign cloud platform; missing "${w}"`);
  if (!/co-founder and system designer/i.test(said)) failures.push("home hero: he is the co-founder and system designer of ZenDevz");
  if (/Co-founded the company and designed its cloud/.test(said)) failures.push("home hero: ZenDevz is the platform itself, not a company that has one");
  if (/>Now<|Based in|Goowali|Agnos/.test(hero)) failures.push("home hero: one company, no status or city block");
  // The line under the roles says what he does for a business, in one sentence.
  const lead = hero.match(/<p class="[^"]*\bhero-lead\b[^"]*"[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? "";
  const leadText = visible(lead).replace(/\s+/g, " ").trim();
  if (!/^I help businesses grow\b/.test(leadText)) failures.push(`home hero: the lead must say what he does for a business ("I help businesses grow …"); reads "${leadText}"`);
  for (const w of ["software", "automation", "AI", "leads"]) if (!leadText.includes(w)) failures.push(`home hero: the lead must mention ${w}`);
  if ((leadText.match(/[.!?]/g) ?? []).length !== 1 || !/[.]$/.test(leadText)) failures.push("home hero: the lead is one sentence");
  if (/I build companies/.test(visible(home3))) failures.push("home: the old line (I build companies …) is replaced");
}

// The home page is staged: a dark stage hero with the portrait in an arch and his three roles
// turning in one line, live products first as real screens, then the four parts as chapters that
// stack, then the cloud map and the closing band.
{
  const h = await html("/");
  const hero = h.match(/<section[^>]*class="wrap relative grid[\s\S]*?<\/section>/)?.[0] ?? "";
  if (!/class="wrap relative grid[^"]*\bhero-stage\b/.test(hero)) failures.push("home hero: the hero is a stage panel (class hero-stage)");
  if (!/class="[^"]*\bhero-arch\b/.test(hero)) failures.push("home hero: the portrait stands in an arch (class hero-arch)");
  const roles = hero.match(/<span class="hero-roles[\s\S]*?<\/span><\/span><\/span>/)?.[0] ?? "";
  for (const r of ["Founder", "Engineer", "Researcher"]) if (!roles.includes(`>${r}<`)) failures.push(`home hero: the roles line must turn through ${r}`);
  if (!/aria-hidden="true"/.test(roles)) failures.push("home hero: the turning words are hidden from readers (aria-hidden); the role is stated once, still");
  if (!/Founder, engineer and researcher/.test(visible(hero))) failures.push("home hero: the three roles must be stated in one sentence for readers");
  if (!/class="[^"]*\bhero-card\b/.test(hero) || !/href="\/engineer\/zendevz"/.test(hero)) failures.push("home hero: the ZenDevz card (hero-card) must link to /engineer/zendevz");

  const chapters = [...h.matchAll(/<li class="chapter\b[^"]*"/g)];
  if (chapters.length !== 4) failures.push(`home: four chapters, one per part; found ${chapters.length}`);
  const cards = h.split(/<li class="chapter\b/).slice(1);
  for (const [i, href] of ["/founder", "/engineer", "/researcher", "/person"].entries()) {
    const card = cards[i] ?? "";
    if (!card.includes(`href="${href}"`)) failures.push(`home: chapter ${i + 1} must link to ${href}`);
    if (!/class="chapter-art\b/.test(card)) failures.push(`home: the ${href} chapter must carry its own drawing (chapter-art)`);
  }

  const frames = [...h.matchAll(/class="live-frame\b/g)].length;
  if (frames !== 2) failures.push(`home: the live products show as two browser frames; found ${frames}`);
  for (const d of ["zendevz", "rokomferi"]) if (!new RegExp(`class="live-frame[\\s\\S]*?alt="[^"]*${d}`, "i").test(h)) failures.push(`home: the ${d} frame must show its screen`);
  const at = (needle) => h.indexOf(needle);
  if (!(at('id="live-title"') > 0 && at('id="live-title"') < at('id="parts-title"') && at('id="parts-title"') < at('id="inside-title"'))) failures.push("home: order is hero, live products, the four parts, the cloud map");
}

// Roles as he holds them: director of Agnos Limited, a Bangladeshi limited company; co-founder and
// system designer of ZenDevz (its core platform engineer); co-founder of Goowali, a sister concern of Agnos.
{
  const read = (p) => readFile(join(root, p), "utf8");
  const visible = (html) => html.replace(/<script[\s\S]*?<\/script>/g, "");
  const [home, founder, person] = (await Promise.all(["index.html", "founder.html", "person.html"].map(read))).map(visible);
  const card = (role, name) => new RegExp(`>${role}</p><h3[^>]*>${name}<`).test(founder);
  if (!card("Director", "Agnos Limited")) failures.push("founder: Agnos Limited must say Director");
  if (!card("Co-founder and system designer", "ZenDevz")) failures.push("founder: ZenDevz must say Co-founder and system designer");
  if (!card("Co-founder", "Goowali")) failures.push("founder: no Goowali card with Co-founder");
  if (!/sister concern of Agnos Limited/.test(founder)) failures.push("founder: Goowali must read as a sister concern of Agnos Limited");
  // Goowali is a fresh-milk business with its own supply chain; its website is not the story.
  if (!/fresh milk[^<]*own supply chain|own supply chain[^<]*fresh milk/i.test(founder)) failures.push("founder: Goowali must read as fresh milk with its own supply chain");
  if (/Built goowali\.com/i.test(person + founder)) failures.push("person/founder: Goowali is the business, not its website");
  if (!/Goowali/.test(person) || !/Director/.test(person)) failures.push("person: the record must carry Goowali and the Agnos directorship");
  if (/Founder of Agnos|companies of my own/i.test(home + founder + person)) failures.push('home/founder/person: Agnos is a directorship, not "founder of" or "of my own"');
  if (!/<meta name="description" content="[^"]*Director of Agnos Limited/.test(home)) failures.push("home: meta description must say Director of Agnos Limited");
  const record = person.match(/<ol class="record[\s\S]*?<\/ol>/)?.[0] ?? "";
  const onRecord = (record.match(/rec-dot/g) ?? []).length;
  // The count itself is not printed anywhere (only the two proofs carry numbers); the record just has to be there.
  if (onRecord < 4) failures.push(`person: the record lists ${onRecord} roles; it should carry the Director, Co-founder and Engineer roles`);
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
  // Projects dropped from the engineer part stay gone: no names, no routes.
  const dropped = text.match(/\b(Vocalis|Kommerz|Sprinklare|Amardera)\b/) ?? text.match(/href="\/engineer\/(vocalis|kommerz|codex-intelligence|sprinklare|amardera)"/);
  if (dropped) failures.push(`${name}: mentions a dropped project: ${dropped[0]}`);
  // The footer signs off with name and role only; where he is lives in the hero and the bio.
  if (/Dhaka|Bangladesh/.test(text.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? "")) failures.push(`${name}: footer mentions the location`);
  if (/uppercase/.test(text)) failures.push(`${name}: uses an all-caps label`);
  if (/font-mono/.test(text)) failures.push(`${name}: uses a monospace label`);
}

// Profiles: the ones he gave, in the footer. No X: no handle there is confirmed.
{
  const footer = home.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? "";
  for (const h of ["linkedin.com/in/iammahbubalam", "github.com/iammahbubalam", "scholar.google.com/citations?user=a30RowgAAAAJ", "facebook.com/Iammahbubalam", "instagram.com/iammahbubalam_"]) {
    if (!footer.includes(h)) failures.push(`footer: missing the profile link ${h}`);
  }
  if (/href="https:\/\/(x|twitter)\.com/.test(home) || /name="twitter:creator"/.test(home)) failures.push("home: links an X account that is not confirmed");
}

// Dates follow the CV: research assistant May 2024 to Apr 2025, Metamorphosis Jul 2025 to Mar 2026.
{
  const flat = person.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  for (const d of ["May 2024 – Apr 2025", "Jul 2025 – Mar 2026"]) if (!flat.includes(d)) failures.push(`person: the record must read "${d}"`);
  for (const d of ["Sep 2025", "May 2025 –"]) if (flat.includes(d)) failures.push(`person: "${d}" is not in the CV`);
  // Agnos Limited and Goowali both started in April 2026; no role is left with a bare "Present".
  const since = (flat.match(/Apr 2026 – present/g) ?? []).length;
  if (since < 2 || since % 2) failures.push(`person: Agnos Limited and Goowali must both read "Apr 2026 – present", found ${since}`);
  for (const route of ["/person", "/founder"]) if (/>Present</.test(await html(route))) failures.push(`${route}: a role is dated just "Present"`);
  if (!/2026 – present/.test((await html("/founder")).replace(/<[^>]+>/g, " "))) failures.push("founder: the part header must show 2026 – present for Agnos Limited and Goowali");
}

// Goowali is told only with what the CV and he confirm: own supply chain, subscriptions, bulk supply.
{
  const flat = (await html("/founder")).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  const invented = flat.match(/collected at dawn|farm to the door|from the farm|pure cow|collection, testing|same morning/i);
  if (invented) failures.push(`founder: Goowali claim not confirmed: "${invented[0]}"`);
  if (!/subscription|recurring/i.test(flat) || !/bulk/i.test(flat)) failures.push("founder: Goowali must mention subscription delivery and bulk supply");
}


// ZenDevz is itself a sovereign cloud platform: distributed, decentralized, democratized. He
// co-founded it and designed the system, so his role there is system designer and core platform engineer.
{
  for (const route of ["/", "/founder", "/engineer", "/person", "/engineer/zendevz"]) {
    const t = visible(await html(route)).replace(/\s+/g, " ");
    if (/cloud infrastructure engineer/i.test(t)) failures.push(`${route}: the ZenDevz role is system designer and core platform engineer, not "cloud infrastructure engineer"`);
  }
  const eng = visible(await html("/engineer")).replace(/\s+/g, " ");
  if (!/Core platform engineer/.test(eng)) failures.push("engineer: the ZenDevz role must read Core platform engineer");
  const founder = visible(await html("/founder")).replace(/\s+/g, " ");
  if (!/sovereign cloud platform/i.test(founder)) failures.push("founder: ZenDevz must read as a sovereign cloud platform");
  for (const w of ["distributed", "decentralized", "democratized"]) if (!founder.includes(w)) failures.push(`founder: ZenDevz must be ${w}`);
  const zen = visible(await html("/engineer/zendevz")).replace(/\s+/g, " ");
  if (!/Sovereign cloud platform/.test(zen)) failures.push("engineer/zendevz: the kind line must read Sovereign cloud platform");
}

// Every page opens on a stage of its own, and each stage names its scene, so each page moves in its
// own way (the scenes' rules live in globals.css and are checked in check-motion).
{
  const scenes = {
    "/": "home", "/founder": "founder", "/engineer": "engineer", "/researcher": "researcher", "/person": "person", "/contact": "contact",
    "/engineer/zendevz": "system", "/engineer/oakebase": "system", "/engineer/preepify": "system", "/engineer/rokomferi": "system",
  };
  for (const [route, scene] of Object.entries(scenes)) {
    const tag = (await html(route)).match(/<[a-z]+\b[^>]*\bclass="[^"]*\bstage\b[^"]*"[^>]*>/)?.[0] ?? "";
    if (!tag) failures.push(`${route}: no stage panel at the top`);
    else if (!tag.includes(`data-scene="${scene}"`)) failures.push(`${route}: its stage must carry data-scene="${scene}"`);
  }
}

// Buttons sit on one system on a phone: a group of actions is one column of equal, full-width
// buttons (.actions), and small pill links (profiles) are an even two-column grid (.chips).
{
  const count = (h, re) => (h.match(re) ?? []).length;
  const want = { "/": [2, 0], "/founder": [3, 0], "/person": [2, 1], "/contact": [1, 1] };
  for (const [route, [actions, chips]] of Object.entries(want)) {
    const h = await html(route);
    if (count(h, /class="actions\b/g) < actions) failures.push(`${route}: ${actions} button group(s) must use .actions; found ${count(h, /class="actions\b/g)}`);
    if (count(h, /class="chips\b/g) < chips) failures.push(`${route}: the profile links must use .chips`);
  }
  // No button sits loose with a hand-rolled row: every .btn row is an .actions or lives in a flex column.
  const hero = (await html("/")).match(/<section[^>]*class="wrap relative grid[\s\S]*?<\/section>/)?.[0] ?? "";
  if (/class="intro-rise mt-7 flex/.test(hero)) failures.push("home hero: the buttons are a hand-rolled row; use .actions");
}

// The name is one line wherever it is set: the hero scales to fit its column and never wraps.
{
  const hero = (await html("/")).match(/<section[^>]*class="wrap relative grid[\s\S]*?<\/section>/)?.[0] ?? "";
  const name = hero.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? "";
  if (visible(name).replace(/\s+/g, " ").trim() !== "Mahbub Alam") failures.push("home hero: the h1 is the name, Mahbub Alam");
  const header = (await html("/")).match(/<header[\s\S]*?<\/header>/)?.[0] ?? "";
  const logo = header.match(/<a[^>]*href="\/"[^>]*>/)?.[0] ?? "";
  if (!/whitespace-nowrap/.test(logo)) failures.push("header: the name beside the mark must not wrap (whitespace-nowrap)");
  const footer = (await html("/")).match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? "";
  const papers = ((await html("/researcher")).match(/<main[\s\S]*<\/main>/)?.[0] ?? "").replace(/<script[\s\S]*?<\/script>/g, "");
  const whole = (papers.match(/whitespace-nowrap"><strong[^>]*>Md\. Mahbub Alam/g) ?? []).length;
  const all = (papers.match(/Md\. Mahbub Alam/g) ?? []).length;
  if (all === 0 || whole !== all) failures.push(`researcher: his name in an author list must not wrap (whitespace-nowrap); ${all - whole} of ${all} do not`);
  const foot = footer.match(/<p class="([^"]*)"/)?.[1] ?? "";
  if (!/whitespace-nowrap/.test(foot)) failures.push("footer: the name must not wrap (whitespace-nowrap)");
}

// WhatsApp replaces the phone number: no number and no tel: link anywhere, and his chat link on the
// pages where a visitor looks for a way to reach him (contact, person, and the footer on every page).
{
  const wa = "https://wa.me/iammamhbubnirjon";
  const routes = ["/", "/founder", "/engineer", "/researcher", "/person", "/contact", "/engineer/zendevz", "/engineer/oakebase", "/engineer/preepify", "/engineer/rokomferi"];
  for (const r of routes) {
    const raw = await html(r);
    if (/href="tel:|\+880|1726\s?131573|"telephone"/.test(raw)) failures.push(`${r}: the phone number must be gone; WhatsApp replaces it`);
    if (!raw.includes(`href="${wa}"`)) failures.push(`${r}: no WhatsApp link (${wa})`);
  }
  const contact = await html("/contact");
  const tag = contact.match(/<a[^>]*href="https:\/\/wa\.me\/iammamhbubnirjon"[^>]*>/)?.[0] ?? "";
  if (!/target="_blank"/.test(tag) || !/rel="noopener/.test(tag)) failures.push("contact: the WhatsApp link opens in a new tab with rel=noopener");
}

// Social links carry their brand mark. Icon-only links (the footer row) name themselves with aria-label.
{
  const names = ["LinkedIn", "GitHub", "Google Scholar", "Facebook", "Instagram", "WhatsApp"];
  const footer = (await html("/")).match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? "";
  const row = footer.match(/<ul[^>]*aria-label="Social profiles"[^>]*>[\s\S]*?<\/ul>/)?.[0] ?? "";
  if (!row) failures.push('footer: no social icon row (<ul aria-label="Social profiles">)');
  for (const n of names) {
    const a = row.match(new RegExp(`<a[^>]*aria-label="${n}"[^>]*>[\\s\\S]*?</a>`))?.[0] ?? "";
    if (!a) failures.push(`footer: no icon link named ${n}`);
    else if (!/<svg[^>]*social-icon/.test(a)) failures.push(`footer: the ${n} link has no icon`);
  }
  for (const route of ["/person", "/contact"]) {
    const main = ((await html(route)).match(/<main[\s\S]*<\/main>/)?.[0] ?? "").replace(/<script[\s\S]*?<\/script>/g, "");
    const icons = (main.match(/<svg[^>]*social-icon/g) ?? []).length;
    if (icons < 5) failures.push(`${route}: social links need their icons (${icons} found, want 5 or more)`);
  }
}

// The footer is built like a site's: who he is, a way to reach him, the story's pages, the profiles as
// icons, and a closing bar with the year and a way back up. It never names a place.
{
  const footer = (await html("/")).match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? "";
  const text = visible(footer).replace(/\s+/g, " ");
  if (!/aria-label="Footer"/.test(footer)) failures.push("footer: the page links need their own <nav aria-label=\"Footer\">");
  if (!/mailto:mdmahbubnirjon@gmail\.com/.test(footer)) failures.push("footer: the email link is missing");
  if (!/href="\/md-mahbub-alam-cv\.pdf"[^>]*download|download[^>]*href="\/md-mahbub-alam-cv\.pdf"/.test(footer)) failures.push("footer: the CV download is missing");
  if (!/Start a project/.test(text)) failures.push("footer: a Start a project link is missing");
  if (!/Back to top/.test(footer)) failures.push("footer: a Back to top control is missing");
  if (!/&copy;|©/.test(footer) || !/2026/.test(text)) failures.push("footer: the copyright line is missing");
  if (!/Agnos Limited/.test(text)) failures.push("footer: say that projects run through Agnos Limited");
  // Left-aligned on a phone, like the rest of the page; the bottom bar is one row, the year left and the way up right.
  if (/center-sm|text-center/.test(footer)) failures.push("footer: text sits on the left edge on a phone, not centred");
  const bar = footer.match(/<div class="wrap flex[^"]*"/)?.[0] ?? "";
  if (!/justify-between/.test(bar) || /flex-col/.test(bar)) failures.push("footer: the bottom bar is one row (year left, Back to top right) on a phone");
}

// Every page names its own body (data-page on <main>), so its body moves in its own way.
{
  const pages = {
    "/": "home", "/founder": "founder", "/engineer": "engineer", "/researcher": "researcher", "/person": "person", "/contact": "contact",
    "/engineer/zendevz": "system", "/engineer/oakebase": "system", "/engineer/preepify": "system", "/engineer/rokomferi": "system",
  };
  for (const [route, page] of Object.entries(pages)) {
    // A page that streams has a loading <main> first; the real one is the one with the page name.
    const mains = [...(await html(route)).matchAll(/<main[^>]*>/g)].map((m) => m[0]);
    if (!mains.some((m) => m.includes(`data-page="${page}"`))) failures.push(`${route}: <main> must carry data-page="${page}"`);
  }
}

// Alignment is chosen per place. Text (headings, leads, lists, cards, papers, forms, the footer) sits on one
// left edge at every width, so a reader's eye has one line to follow. Only the home hero, one self-contained
// composition (portrait, name, role, a short line, two buttons), centres on a phone. Nothing else may.
{
  const routes = ["/", "/founder", "/engineer", "/researcher", "/person", "/contact", "/engineer/zendevz", "/engineer/oakebase", "/engineer/preepify", "/engineer/rokomferi"];
  for (const r of routes) {
    const body = ((await html(r)).match(/<main[\s\S]*<\/main>/g)?.pop() ?? "").replace(/<script[\s\S]*?<\/script>/g, "");
    const centred = (body.match(/class="[^"]*(?:center-sm|text-center)[^"]*"/g) ?? []);
    const allowed = r === "/" ? 1 : 0;
    if (centred.length !== allowed) failures.push(`${r}: ${centred.length} centred block(s) in the page body, want ${allowed}${r === "/" ? " (the hero copy)" : ""}`);
    if (r === "/" && centred[0] && !/hero-copy/.test(centred[0])) failures.push("/: the one centred block is the hero copy");
  }
}

// No place is named in the copy. Where a university needs its location, its address is given once, as an
// <address> in the education block, and nowhere else (the person's own JSON-LD carries no address either).
{
  const routes = ["/", "/founder", "/engineer", "/researcher", "/person", "/contact", "/engineer/zendevz", "/engineer/oakebase", "/engineer/preepify", "/engineer/rokomferi"];
  for (const r of routes) {
    const raw = await html(r);
    const bare = raw.replace(/<address[\s\S]*?<\/address>/g, "").replace(/<script[\s\S]*?<\/script>/g, "");
    const place = bare.match(/Dhaka|Bangladesh\w*|Bengal\w*/);
    if (place) failures.push(`${r}: names a place ("${place[0]}"); only the university's address may`);
  }
  const person = await html("/person");
  const addr = person.match(/<address[^>]*>([\s\S]*?)<\/address>/)?.[1] ?? "";
  if (visible(addr).replace(/\s+/g, " ").trim() !== "United City, Madani Avenue, Badda, Dhaka 1212, Bangladesh") failures.push("person: the education block needs the university's address (United City, Madani Avenue, Badda, Dhaka 1212, Bangladesh) in an <address>");
  const ld = JSON.parse((await html("/")).match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? "{}");
  if (ld.address) failures.push("JSON-LD: the person carries no address");
  if (!ld.alumniOf?.address?.streetAddress) failures.push("JSON-LD: the university carries its address");
}

// The person page tells the story in his own order and carries his WakaTime badge, with the caveat that
// it counts only part of what he has written.
{
  const person = await html("/person");
  const story = (person.match(/<section[^>]*id="story"[\s\S]*?<\/section>/)?.[0] ?? "").replace(/<script[\s\S]*?<\/script>/g, "");
  const paras = [...story.matchAll(/<p\b[^>]*data-story[^>]*>([\s\S]*?)<\/p>/g)].map((m) => visible(m[1]).replace(/\s+/g, " ").trim());
  if (paras.length < 6) failures.push(`person: the story is ${paras.length} paragraph(s); tell it in at least 6 (data-story)`);
  const words = paras.join(" ").split(/\s+/).filter(Boolean).length;
  if (words < 280 || words > 520) failures.push(`person: the story runs ${words} words; keep it between 280 and 520`);
  const text = paras.join(" ");
  const order = ["businessman", "September 2020", "JavaScript", "moved to C", "June 2021", "United International University", "Java", "Spring Boot", "Sami Azam", "Charles Darwin University", "machine learning", "Go", "ZenDevz", "Agnos", "Goowali", "inshallah", "Allah"];
  let at = -1;
  for (const k of order) {
    const i = text.indexOf(k, Math.max(at, 0));
    if (i < 0) failures.push(`person story: missing or out of order: "${k}"`);
    else at = i;
  }
  if (/hire me|passionate|journey|tapestry/i.test(text)) failures.push("person story: reads like a template (hire me / passionate / journey)");
  const wk = person.match(/<a[^>]*href="https:\/\/wakatime\.com\/@747764c1-1812-4199-a3fb-25cb1b7500ce"[^>]*>[\s\S]*?<\/a>/)?.[0] ?? "";
  if (!wk) failures.push("person: the WakaTime link is missing");
  else if (!/<img[^>]*src="https:\/\/wakatime\.com\/badge\/user\/747764c1-1812-4199-a3fb-25cb1b7500ce\.svg"[^>]*alt="Total time coded since Apr 17 2022"/.test(wk) && !/<img[^>]*alt="Total time coded since Apr 17 2022"[^>]*src="https:\/\/wakatime\.com\/badge\/user\/747764c1-1812-4199-a3fb-25cb1b7500ce\.svg"/.test(wk)) failures.push("person: the WakaTime badge image or its alt text is wrong");
  if (!/about half/i.test(visible(person))) failures.push("person: say the WakaTime total is only about half of the real time");
}

if (failures.length) {
  console.error(`FAIL (${failures.length})\n- ${failures.join("\n- ")}`);
  process.exit(1);
}
console.log("PASS: site checks");
