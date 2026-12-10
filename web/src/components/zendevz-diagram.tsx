"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { subsystems } from "@/content/profile";
import { prefersReducedMotion } from "@/lib/motion";

/* One vertical layout that reads at phone width and sits beside the detail panel on desktop.
   Layers, top to bottom: consoles, control, contributed machines, mesh, edge. */

/* layer: start-up order, top to bottom (globals.css .dg[data-boot]). */
type Box = { key: string; id: string; x: number; y: number; w: number; h: number; layer: number; sub?: string; pill?: boolean };

const boxes: Box[] = [
  { key: "zencloud", id: "zencloud", x: 0, y: 28, w: 192, h: 54, layer: 0 },
  { key: "zenith", id: "zenith", x: 208, y: 28, w: 192, h: 54, layer: 0 },
  { key: "zenager", id: "zenager", x: 0, y: 136, w: 248, h: 58, layer: 1 },
  { key: "zenvault", id: "zenvault", x: 264, y: 136, w: 136, h: 58, layer: 1 },
  { key: "h1", id: "zctl", x: 0, y: 250, w: 122, h: 62, layer: 2, sub: "contributor 1" },
  { key: "h2", id: "zctl", x: 139, y: 250, w: 122, h: 62, layer: 2, sub: "contributor 2" },
  { key: "h3", id: "zctl", x: 278, y: 250, w: 122, h: 62, layer: 2, sub: "contributor 3" },
  { key: "znet", id: "znet", x: 0, y: 350, w: 400, h: 40, layer: 3, pill: true },
  { key: "zenoxy", id: "zenoxy", x: 104, y: 430, w: 192, h: 54, layer: 4 },
];

const edges: { d: string; on: string[]; layer: number; dashed?: boolean; dur: number }[] = [
  { d: "M96,82 C96,110 90,108 90,136", on: ["zencloud", "zenager"], layer: 0.5, dur: 1.6 },
  { d: "M304,82 C304,112 180,106 180,136", on: ["zenith", "zenager"], layer: 0.5, dur: 1.9 },
  { d: "M248,165 L264,165", on: ["zenager", "zenvault"], layer: 1.2, dur: 1.1 },
  { d: "M70,194 C70,222 61,222 61,250", on: ["zenager", "zctl"], layer: 1.5, dur: 1.5 },
  { d: "M150,194 C150,222 200,222 200,250", on: ["zenager", "zctl"], layer: 1.5, dur: 1.7 },
  { d: "M222,194 C222,224 339,220 339,250", on: ["zenager", "zctl"], layer: 1.5, dur: 2.0 },
  { d: "M61,312 L61,350", on: ["zctl", "znet", "zenoxy"], layer: 2.5, dashed: true, dur: 1.2 },
  { d: "M200,312 L200,350", on: ["zctl", "znet", "zenoxy"], layer: 2.5, dashed: true, dur: 1.2 },
  { d: "M339,312 L339,350", on: ["zctl", "znet", "zenoxy"], layer: 2.5, dashed: true, dur: 1.2 },
  { d: "M200,430 L200,390", on: ["znet", "zenoxy"], layer: 3.5, dashed: true, dur: 1.3 },
];

const trail = [
  { r: 2.75, o: 1 },
  { r: 2.1, o: 0.45 },
  { r: 1.5, o: 0.2 },
];

const captions = [
  { x: 0, y: 16, text: "Customers" },
  { x: 208, y: 16, text: "Operators" },
  { x: 200, y: 504, text: "Public internet", anchor: "middle" as const },
];

/**
 * The first time the map scrolls into view, it starts up layer by layer (globals.css .dg[data-boot]).
 * A map already on screen when the page loads is left as rendered, so nothing blinks out and back.
 */
function useStartUp() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || el.getBoundingClientRect().top < innerHeight) return;
    el.dataset.boot = "wait";
    let settle: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        el.dataset.boot = "run";
        // After the last layer lands, later selections draw their traffic straight away.
        settle = setTimeout(() => delete el.dataset.boot, 1800);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(settle);
      delete el.dataset.boot;
    };
  }, []);
  return ref;
}

export function ZendevzDiagram() {
  const [active, setActive] = useState("zenager");
  const byId = Object.fromEntries(subsystems.map((s) => [s.id, s]));
  const current = byId[active];
  const map = useStartUp();
  // Pointing at a part (mouse only) previews the parts it talks to; the rest steps back.
  const [hover, setHover] = useState<string | null>(null);
  const near = hover ? new Set(edges.filter((e) => e.on.includes(hover)).flatMap((e) => e.on)) : null;

  return (
    <div className="panel grid overflow-hidden md:grid-cols-12">
      <div ref={map} className="dg border-b border-line px-3 py-5 sm:p-8 md:col-span-7 md:border-b-0 md:border-r">
        <svg
          viewBox="-2 0 404 512"
          className="mx-auto block h-auto w-full max-w-[26rem]"
          role="group"
          aria-label="ZenDevz Cloud architecture. Select a part to read about it."
        >
          {captions.map((c) => (
            <text key={c.text} x={c.x} y={c.y} fontSize="12.5" className="fill-ink-3" textAnchor={c.anchor}>
              {c.text}
            </text>
          ))}

          {edges.map((e, i) => {
            const on = e.on.includes(active);
            return (
              <g key={e.d}>
                <path
                  id={`dg-e${i}`}
                  d={e.d}
                  className={e.dashed ? "dg-edge dg-dashed" : "dg-edge"}
                  data-on={on}
                  data-near={hover && !on && e.on.includes(hover) ? true : undefined}
                  data-dim={hover && !e.on.includes(hover) ? true : undefined}
                  pathLength={e.dashed ? undefined : 1}
                  strokeDasharray={e.dashed ? "3 4" : undefined}
                  style={{ "--layer": e.layer } as CSSProperties}
                />
                {/* Traffic: a packet with a short trail, the trail a few hundredths of a second behind. */}
                {on &&
                  trail.map((t, k) => (
                    <circle key={k} r={t.r} opacity={t.o} className={k ? "dg-packet dg-trail fill-accent" : "dg-packet fill-accent"}>
                      <animateMotion dur={`${e.dur}s`} begin={`${-(trail.length - 1 - k) * 0.07}s`} repeatCount="indefinite">
                        <mpath href={`#dg-e${i}`} />
                      </animateMotion>
                    </circle>
                  ))}
              </g>
            );
          })}

          {boxes.map((b) => {
            const s = byId[b.id];
            const on = active === b.id;
            const cx = b.x + b.w / 2;
            return (
              <g
                key={b.key}
                role="button"
                tabIndex={b.key === "h2" || b.key === "h3" ? -1 : 0}
                aria-pressed={on}
                aria-label={`${s.name}, ${s.role}`}
                className="dg-node"
                data-on={on}
                data-dim={near && !near.has(b.id) ? true : undefined}
                onPointerEnter={(ev) => ev.pointerType === "mouse" && setHover(b.id)}
                onPointerLeave={() => setHover(null)}
                style={{ "--layer": b.layer } as CSSProperties}
                onClick={() => setActive(b.id)}
                onKeyDown={(ev) => {
                  if (ev.key === "Enter" || ev.key === " ") {
                    ev.preventDefault();
                    setActive(b.id);
                  }
                }}
              >
                <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={b.pill ? b.h / 2 : 10} />
                {b.pill ? (
                  <text x={cx} y={b.y + b.h / 2 + 4.5} fontSize="13" textAnchor="middle" className="fill-ink">
                    <tspan fontWeight="600">{s.name}</tspan>
                    <tspan className="fill-ink-3"> {s.role.toLowerCase()}</tspan>
                  </text>
                ) : (
                  <>
                    <text x={cx} y={b.y + b.h / 2 - 2} fontSize="15" fontWeight="600" textAnchor="middle" className="fill-ink">
                      {s.name}
                    </text>
                    <text x={cx} y={b.y + b.h / 2 + 15} fontSize="12.5" textAnchor="middle" className="fill-ink-3">
                      {b.sub ?? s.role}
                    </text>
                  </>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <div key={current.id} className="panel-in flex flex-col p-6 sm:p-8 md:col-span-5" aria-live="polite">
        <p className="t-meta">{current.role}</p>
        <h3 className="t-h2 mt-1">{current.name}</h3>
        <p className="mt-4 text-ink-2">{current.text}</p>
        <ul className="mt-6 space-y-3 border-t border-line pt-5">
          {current.points.map((p) => (
            <li key={p} className="flex gap-3 text-[0.9375rem]">
              <span aria-hidden="true" className="mt-[0.6rem] size-1 flex-none rounded-full bg-ink-3" />
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-1.5 md:mt-auto md:pt-6">
          {current.stack.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
