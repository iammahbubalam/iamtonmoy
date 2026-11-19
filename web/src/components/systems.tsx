"use client";

import Link from "next/link";
import { useState } from "react";
import { person, subsystems } from "@/content/site";

type Box = { id: string; x: number; y: number; w: number; h: number; label?: string };

const boxes: Box[] = [
  { id: "zencloud", x: 30, y: 44, w: 150, h: 56 },
  { id: "zenith", x: 30, y: 150, w: 150, h: 56 },
  { id: "zenager", x: 300, y: 86, w: 160, h: 78 },
  { id: "zenvault", x: 305, y: 250, w: 150, h: 56 },
  { id: "zenoxy", x: 30, y: 380, w: 150, h: 56 },
  { id: "znet", x: 410, y: 384, w: 110, h: 48 },
  { id: "zctl", x: 580, y: 44, w: 150, h: 76, label: "host-1" },
  { id: "zctl", x: 580, y: 172, w: 150, h: 76, label: "host-2" },
  { id: "zctl", x: 580, y: 300, w: 150, h: 76, label: "host-3" },
];

const edges: { d: string; nodes: string[]; dashed?: boolean; dur: number; reverse?: boolean }[] = [
  { d: "M180,72 C240,72 240,112 300,112", nodes: ["zencloud", "zenager"], dur: 3.2 },
  { d: "M180,178 C240,178 240,138 300,138", nodes: ["zenith", "zenager"], dur: 4.1 },
  { d: "M460,108 C520,108 520,82 580,82", nodes: ["zenager", "zctl"], dur: 2.6 },
  { d: "M460,125 C525,125 515,210 580,210", nodes: ["zenager", "zctl"], dur: 3.4, reverse: true },
  { d: "M460,142 C535,142 505,338 580,338", nodes: ["zenager", "zctl"], dur: 3.9 },
  { d: "M380,164 L380,250", nodes: ["zenager", "zenvault"], dur: 2.9 },
  { d: "M180,408 L410,408", nodes: ["zenoxy", "znet"], dashed: true, dur: 2.8 },
  { d: "M520,412 C555,412 548,356 580,352", nodes: ["znet", "zenoxy", "zctl"], dashed: true, dur: 2.2 },
  { d: "M520,400 C562,400 540,236 580,228", nodes: ["znet", "zenoxy", "zctl"], dashed: true, dur: 3.1 },
  { d: "M655,120 L655,172", nodes: ["znet", "zctl"], dashed: true, dur: 2.4 },
  { d: "M655,248 L655,300", nodes: ["znet", "zctl"], dashed: true, dur: 2.7, reverse: true },
];

const captions = [
  { x: 30, y: 32, text: "Customers" },
  { x: 30, y: 138, text: "Operators" },
  { x: 30, y: 368, text: "Public internet" },
  { x: 580, y: 32, text: "Contributed machines" },
];

export function Systems({ more = false }: { more?: boolean }) {
  const [active, setActive] = useState("zenager");
  const idx = Math.max(
    0,
    subsystems.findIndex((s) => s.id === active),
  );
  const current = subsystems[idx] ?? subsystems[0];
  const byId = Object.fromEntries(subsystems.map((s) => [s.id, s]));
  const prev = subsystems[(idx - 1 + subsystems.length) % subsystems.length];
  const next = subsystems[(idx + 1) % subsystems.length];
  const stackItems = current.stack.split(",").map((s) => s.trim());

  return (
    <section aria-labelledby="sys-h" className="bg-slate py-20 text-paper md:py-28">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
          <h2 id="sys-h" className="heading">
            A cloud built from idle hardware
          </h2>
          {more ? (
            <p className="max-w-[34rem] text-paper/75">
              I co-founded{" "}
              <a href={person.zendevz} target="_blank" rel="noopener" className="link text-paper">
                ZenDevz
              </a>{" "}
              and architected its core. It runs managed Kubernetes and VMs across community-contributed compute for
              3,000+ users. Inspect any of the seven subsystems below.
            </p>
          ) : (
            <p className="max-w-[34rem] text-paper/75">
              Seven subsystems coordinate intent, hypervisors, mesh tunnels, and ingress. Select one to inspect it.
            </p>
          )}
        </div>

        <div role="group" aria-label="ZenDevz systems" className="mt-10 flex flex-wrap gap-2">
          {subsystems.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={s.id === active}
              onClick={() => setActive(s.id)}
              className="rounded-full border border-paper/25 px-4 py-1.5 text-[0.95rem] transition-colors hover:border-paper/70 aria-pressed:border-amber aria-pressed:bg-amber aria-pressed:font-semibold aria-pressed:text-ink"
            >
              <span className="tabular mr-1.5 font-mono text-[0.72rem] opacity-70">
                {String(i + 1).padStart(2, "0")}
              </span>
              {s.name}
            </button>
          ))}
        </div>

        <p className="mt-6 text-[0.95rem] text-paper/70 sm:hidden">Swipe the diagram sideways to see all of it.</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-14">
          <div className="-mx-5 overflow-x-auto px-5 lg:mx-0 lg:px-0">
            <svg
              viewBox="0 0 760 470"
              className="h-auto w-full min-w-[640px]"
              role="img"
              aria-label="Architecture diagram of ZenDevz. Customers and operators reach the Zenager control plane through Zencloud and Zenith. Zenager directs zctl agents on three contributed machines and backs up through Zenvault. Public traffic enters through the Zenoxy proxy and reaches machines over the Znet mesh."
            >
              {captions.map((c) => (
                <text key={c.text} x={c.x} y={c.y} fontSize="12" fill="#9ca3b0">
                  {c.text}
                </text>
              ))}

              {edges.map((e, i) => {
                const on = e.nodes.includes(active);
                return (
                  <g key={e.d}>
                    <path
                      id={`edge-${i}`}
                      d={e.d}
                      className="edge"
                      data-on={on}
                      strokeDasharray={e.dashed ? "5 6" : undefined}
                    />
                    <circle r={on ? 4 : 3} fill={on ? "#f2b233" : "#8b909c"} className="packet">
                      <animateMotion
                        dur={`${e.dur}s`}
                        repeatCount="indefinite"
                        keyPoints={e.reverse ? "1;0" : "0;1"}
                        keyTimes="0;1"
                        calcMode="linear"
                      >
                        <mpath href={`#edge-${i}`} />
                      </animateMotion>
                    </circle>
                  </g>
                );
              })}

              {boxes.map((b) => {
                const s = byId[b.id];
                const cx = b.x + b.w / 2;
                const isHost = Boolean(b.label);
                return (
                  <g
                    key={b.id + (b.label ?? "")}
                    className="node"
                    data-active={b.id === active}
                    onClick={() => setActive(b.id)}
                  >
                    <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={b.id === "znet" ? 24 : 6} />
                    {isHost ? (
                      <>
                        <text x={b.x + 14} y={b.y + 26} fontSize="15" fontWeight="600" fill="#f4f4f1">
                          zctl
                        </text>
                        <text x={b.x + b.w - 14} y={b.y + 26} fontSize="11" fill="#9ca3b0" textAnchor="end">
                          {b.label}
                        </text>
                        {[0, 1, 2].map((v) => (
                          <rect
                            key={v}
                            x={b.x + 14 + v * 42}
                            y={b.y + 42}
                            width="34"
                            height="20"
                            rx="3"
                            style={{ fill: "#2b303b", stroke: "none" }}
                          />
                        ))}
                      </>
                    ) : (
                      <>
                        <text
                          x={cx}
                          y={b.y + b.h / 2 - (b.id === "znet" ? -5 : 2)}
                          fontSize={b.id === "zenager" ? 18 : 15}
                          fontWeight="600"
                          fill="#f4f4f1"
                          textAnchor="middle"
                        >
                          {s.name}
                        </text>
                        {b.id !== "znet" && (
                          <text x={cx} y={b.y + b.h / 2 + 16} fontSize="11.5" fill="#9ca3b0" textAnchor="middle">
                            {s.role}
                          </text>
                        )}
                      </>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          <div key={current.id} className="panel-in flex flex-col justify-between" aria-live="polite">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[0.78rem] uppercase tracking-wider text-amber">{current.layer}</span>
                <span className="tabular font-mono text-[0.78rem] text-paper/70">
                  {String(idx + 1).padStart(2, "0")} / {String(subsystems.length).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-2 text-3xl font-semibold font-stretch-[118%]">{current.name}</h3>
              <p className="mt-4 text-lg leading-relaxed text-paper/90">{current.plain}</p>
              <ul className="mt-6 space-y-3 border-t border-paper/20 pt-6 text-paper/80">
                {current.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-amber" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${current.name} technology stack`}>
                {stackItems.map((tech) => (
                  <li
                    key={tech}
                    className="rounded border border-paper/20 bg-white/5 px-2.5 py-1 font-mono text-[0.72rem] text-paper/80"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-paper/20 pt-5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActive(prev.id)}
                  className="rounded border border-paper/25 px-3 py-1.5 text-sm text-paper/85 transition-colors hover:border-paper/60 hover:text-paper"
                >
                  &larr; {prev.name}
                </button>
                <button
                  type="button"
                  onClick={() => setActive(next.id)}
                  className="rounded border border-paper/25 px-3 py-1.5 text-sm text-paper/85 transition-colors hover:border-paper/60 hover:text-paper"
                >
                  {next.name} &rarr;
                </button>
              </div>
              {more && (
                <Link href="/zendevz" className="link text-sm font-semibold text-amber">
                  Read full architecture
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
