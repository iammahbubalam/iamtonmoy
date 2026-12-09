"use client";

import { useState } from "react";
import { subsystems } from "@/content/profile";

/* One vertical layout that reads at phone width and sits beside the detail panel on desktop.
   Layers, top to bottom: consoles, control, contributed machines, mesh, edge. */

type Box = { key: string; id: string; x: number; y: number; w: number; h: number; sub?: string; pill?: boolean };

const boxes: Box[] = [
  { key: "zencloud", id: "zencloud", x: 0, y: 28, w: 192, h: 54 },
  { key: "zenith", id: "zenith", x: 208, y: 28, w: 192, h: 54 },
  { key: "zenager", id: "zenager", x: 0, y: 136, w: 248, h: 58 },
  { key: "zenvault", id: "zenvault", x: 264, y: 136, w: 136, h: 58 },
  { key: "h1", id: "zctl", x: 0, y: 250, w: 122, h: 62, sub: "contributor 1" },
  { key: "h2", id: "zctl", x: 139, y: 250, w: 122, h: 62, sub: "contributor 2" },
  { key: "h3", id: "zctl", x: 278, y: 250, w: 122, h: 62, sub: "contributor 3" },
  { key: "znet", id: "znet", x: 0, y: 350, w: 400, h: 40, pill: true },
  { key: "zenoxy", id: "zenoxy", x: 104, y: 430, w: 192, h: 54 },
];

const edges: { d: string; on: string[]; dashed?: boolean; dur: number }[] = [
  { d: "M96,82 C96,110 90,108 90,136", on: ["zencloud", "zenager"], dur: 1.6 },
  { d: "M304,82 C304,112 180,106 180,136", on: ["zenith", "zenager"], dur: 1.9 },
  { d: "M248,165 L264,165", on: ["zenager", "zenvault"], dur: 1.1 },
  { d: "M70,194 C70,222 61,222 61,250", on: ["zenager", "zctl"], dur: 1.5 },
  { d: "M150,194 C150,222 200,222 200,250", on: ["zenager", "zctl"], dur: 1.7 },
  { d: "M222,194 C222,224 339,220 339,250", on: ["zenager", "zctl"], dur: 2.0 },
  { d: "M61,312 L61,350", on: ["zctl", "znet", "zenoxy"], dashed: true, dur: 1.2 },
  { d: "M200,312 L200,350", on: ["zctl", "znet", "zenoxy"], dashed: true, dur: 1.2 },
  { d: "M339,312 L339,350", on: ["zctl", "znet", "zenoxy"], dashed: true, dur: 1.2 },
  { d: "M200,430 L200,390", on: ["znet", "zenoxy"], dashed: true, dur: 1.3 },
];

const captions = [
  { x: 0, y: 16, text: "Customers" },
  { x: 208, y: 16, text: "Operators" },
  { x: 200, y: 504, text: "Public internet", anchor: "middle" as const },
];

export function ZendevzDiagram() {
  const [active, setActive] = useState("zenager");
  const byId = Object.fromEntries(subsystems.map((s) => [s.id, s]));
  const current = byId[active];

  return (
    <div className="panel grid overflow-hidden md:grid-cols-12">
      <div className="border-b border-line px-3 py-5 sm:p-8 md:col-span-7 md:border-b-0 md:border-r">
        <svg
          viewBox="-2 0 404 512"
          className="mx-auto block h-auto w-full max-w-[26rem]"
          role="group"
          aria-label="ZenDevz Cloud architecture. Select a part to read about it."
        >
          {captions.map((c) => (
            <text key={c.text} x={c.x} y={c.y} fontSize="12.5" fill="#666e69" textAnchor={c.anchor}>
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
                  className="dg-edge"
                  data-on={on}
                  strokeDasharray={e.dashed ? "3 4" : undefined}
                />
                {on && (
                  <circle r="2.75" fill="#006a4e" className="dg-packet">
                    <animateMotion dur={`${e.dur}s`} repeatCount="indefinite">
                      <mpath href={`#dg-e${i}`} />
                    </animateMotion>
                  </circle>
                )}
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
                  <text x={cx} y={b.y + b.h / 2 + 4.5} fontSize="13" textAnchor="middle" fill="#101412">
                    <tspan fontWeight="600">{s.name}</tspan>
                    <tspan fill="#666e69"> {s.role.toLowerCase()}</tspan>
                  </text>
                ) : (
                  <>
                    <text x={cx} y={b.y + b.h / 2 - 2} fontSize="15" fontWeight="600" textAnchor="middle" fill="#101412">
                      {s.name}
                    </text>
                    <text x={cx} y={b.y + b.h / 2 + 15} fontSize="12.5" textAnchor="middle" fill="#666e69">
                      {b.sub ?? s.role}
                    </text>
                  </>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <div key={current.id} className="fade-in flex flex-col p-6 sm:p-8 md:col-span-5" aria-live="polite">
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
