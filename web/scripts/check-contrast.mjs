// Checks the colour system in globals.css: every token has a light and a dark value,
// every text pair meets WCAG 2.1 AA in both themes, and components use tokens, not hex.
// Run: node scripts/check-contrast.mjs
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

const src = join(import.meta.dirname, "..", "src");
const css = await readFile(join(src, "app", "globals.css"), "utf8");
const failures = [];

// --color-name: light-dark(#light, #dark);
const tokens = {};
for (const [, name, light, dark] of css.matchAll(/--color-([a-z0-9-]+):\s*light-dark\(\s*(#[0-9a-f]{6})\s*,\s*(#[0-9a-f]{6})\s*\)/gi)) {
  tokens[name] = { light, dark };
}

const required = [
  "bg", "surface", "surface-2", "line", "line-2", "ink", "ink-2", "ink-3",
  "brand", "brand-hover", "brand-deep", "brand-soft", "accent", "accent-hover", "accent-soft", "wash",
];
for (const t of required) if (!tokens[t]) failures.push(`token --color-${t} has no light-dark() pair`);

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const lum = (h) => {
  const [r, g, b] = rgb(h).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
const pick = (name, theme) => (name.startsWith("#") ? name : tokens[name]?.[theme]);

// [foreground, background, minimum ratio]. 4.5 = text, 3 = a fill that must stand out.
const pairs = [
  ["ink", "bg", 4.5], ["ink", "surface", 4.5],
  ["ink-2", "bg", 4.5], ["ink-2", "surface", 4.5], ["ink-2", "surface-2", 4.5],
  ["ink-3", "bg", 4.5], ["ink-3", "surface", 4.5], ["ink-3", "surface-2", 4.5],
  ["accent", "bg", 4.5], ["accent", "surface", 4.5], ["accent", "brand-soft", 4.5], ["accent", "wash", 4.5],
  ["accent-hover", "surface", 4.5],
  ["#ffffff", "brand", 4.5], ["#ffffff", "brand-hover", 4.5], ["#ffffff", "brand-deep", 4.5],
  ["brand-deep", "#ffffff", 4.5],
  ["bg", "ink", 4.5],
  ["ink", "accent-soft", 4.5],
  ["ink", "brand-soft", 4.5],
  ["brand", "bg", 3],
];
for (const theme of ["light", "dark"]) {
  for (const [fg, bg, min] of pairs) {
    const a = pick(fg, theme);
    const b = pick(bg, theme);
    if (!a || !b) continue; // already reported as a missing token
    const r = ratio(a, b);
    if (r < min) failures.push(`${theme}: ${fg} on ${bg} is ${r.toFixed(2)}:1, needs ${min}:1`);
  }
}

// The focus ring follows each element's own shape; setting a radius here would square off every pill.
const focusRule = css.match(/(?:^|\n):focus-visible\s*\{([^}]*)\}/);
if (focusRule && /border-radius/.test(focusRule[1])) failures.push("globals.css: :focus-visible must not set border-radius");

if (!/color-scheme:\s*light dark/.test(css)) failures.push("globals.css: :root must default to color-scheme: light dark");

// Components and pages take colour from tokens; a hex literal there cannot follow the theme.
async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.name.endsWith(".tsx")) out.push(p);
  }
  return out;
}
for (const file of await walk(src)) {
  if (file.endsWith("opengraph-image.tsx")) continue; // a fixed image, not themed
  const text = await readFile(file, "utf8");
  const hex = text.match(/#[0-9a-f]{6}\b|rgba?\(/gi);
  if (hex) failures.push(`${file.slice(src.length)}: hard-coded colour ${hex[0]}`);
  // Brand is a fill colour; as text it drops to 3.4:1 on the dark background. Green text uses accent.
  const brandText = text.match(/\b(?:[a-z-]+:)*text-brand(?:-hover)?(?![\w-])/g);
  if (brandText) failures.push(`${file.slice(src.length)}: green text must use text-accent, not ${brandText[0]}`);
}

if (failures.length) {
  console.error(`FAIL (${failures.length})\n- ${failures.join("\n- ")}`);
  process.exit(1);
}
console.log(`PASS: contrast checks (${Object.keys(tokens).length} tokens, ${pairs.length} pairs x 2 themes)`);
