/**
 * Colour theme. The resolved theme lives on <html data-theme="light|dark">; CSS reads it through
 * color-scheme, so every light-dark() token follows. A stored choice pins a theme; without one,
 * the page follows the device, live.
 */

export type Theme = "light" | "dark";

const KEY = "theme";

/** Browser chrome colours: the page background in each theme (globals.css --color-bg). */
export const themeColors: Record<Theme, string> = { light: "#f4f5f2", dark: "#0b0f0d" };

declare global {
  interface Window {
    __applyTheme?: () => void;
  }
}

/**
 * Inlined in <head> so the right theme is on the page before first paint (no flash).
 * It also keeps the theme in step with the device setting and with other open tabs.
 * Browser chrome: the media-matched theme-color metas from layout.tsx cover the device theme.
 * A pinned theme adds its own meta first in <head> (the first match wins) and removes it when
 * unpinned. Next's metas are left untouched, so React hydrates them as rendered.
 */
export const themeScript = `(function(){
var d=document.documentElement,m=matchMedia("(prefers-color-scheme: dark)"),c=${JSON.stringify(themeColors)};
function a(){var p;try{p=localStorage.getItem("${KEY}")}catch(e){}
var pin=p==="light"||p==="dark",t=pin?p:m.matches?"dark":"light",x=document.getElementById("theme-pin");d.dataset.theme=t;
if(pin){if(!x){x=document.createElement("meta");x.name="theme-color";x.id="theme-pin";document.head.prepend(x)}x.content=c[t]}else if(x)x.remove()}
a();m.addEventListener("change",a);
addEventListener("storage",function(e){if(e.key==="${KEY}")a()});window.__applyTheme=a})()`;

/** The theme on screen now, read from <html>. */
export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

/** Re-render when the theme on <html> changes, from any source. */
export function subscribeTheme(onChange: () => void) {
  const o = new MutationObserver(onChange);
  o.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => o.disconnect();
}

/**
 * Show `theme`. Choosing the device's own theme clears the stored choice, so the page goes back
 * to following the device; choosing the other one pins it.
 * With `from` (the switch's centre, in viewport pixels) the new theme spreads out from that point
 * as a circle (globals.css theme-reveal). Without View Transitions, or with reduced motion, it
 * changes at once.
 */
export function setTheme(theme: Theme, from?: { x: number; y: number }) {
  const device: Theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  try {
    if (theme === device) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, theme);
  } catch {
    // Storage can be blocked; the switch still applies for this page.
  }
  const root = document.documentElement;
  const apply = () => {
    // Colours change at once, not element by element on their own transitions.
    root.dataset.switching = "";
    if (window.__applyTheme) window.__applyTheme();
    else root.dataset.theme = theme;
    requestAnimationFrame(() => requestAnimationFrame(() => delete root.dataset.switching));
  };

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!from || reduce || typeof document.startViewTransition !== "function") {
    apply();
    return;
  }
  const radius = Math.hypot(Math.max(from.x, innerWidth - from.x), Math.max(from.y, innerHeight - from.y));
  root.style.setProperty("--reveal-x", `${from.x}px`);
  root.style.setProperty("--reveal-y", `${from.y}px`);
  root.style.setProperty("--reveal-r", `${radius}px`);
  // Set before the old view is captured: the header joins the page snapshot instead of standing apart.
  root.dataset.reveal = "";
  const transition = document.startViewTransition(() => {
    root.dataset.reveal = "run";
    apply();
  });
  transition.finished.finally(() => {
    delete root.dataset.reveal;
    for (const p of ["--reveal-x", "--reveal-y", "--reveal-r"]) root.style.removeProperty(p);
  });
}
