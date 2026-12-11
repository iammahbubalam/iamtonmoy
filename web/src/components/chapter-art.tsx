import type { CSSProperties } from "react";
import { Morph } from "@/components/page-transition";
import type { PartId } from "@/content/profile";

/*
 * One drawing for each part, in the site's own vocabulary: lines that draw in as the chapter
 * arrives, pads, and small packets of traffic (globals.css .ch-*, .chap-packet). Decorative: the
 * chapter's text carries the meaning, so each drawing is hidden from readers.
 *
 * On a page's own stage each drawing also moves in a way of its own (globals.css, the
 * [data-scene] rules): the founder's companies bloom, the engineer's ledger balances, the
 * researcher's gap is scanned, the person's years are told in turn. Those hooks are the
 * ch-bloom, ch-origin, ch-bar, ch-probe, ch-stop and ch-ring classes below.
 */

export const n = (i: number) => ({ "--i": i }) as CSSProperties;

/** A line that draws itself (pathLength 1, see .ch-draw). `live` lights it in the accent colour. */
export function Line({ d, i = 0, live = false, dashed = false }: { d: string; i?: number; live?: boolean; dashed?: boolean }) {
  return <path d={d} pathLength={1} style={n(i)} className={`ch-line${live ? " ch-live" : ""}${dashed ? " ch-dashed" : " ch-draw"}`} />;
}

/** A packet of traffic running along a path. */
export function Packet({ d, dur, begin = 0 }: { d: string; dur: number; begin?: number }) {
  return (
    <circle r={3.5} className="chap-packet">
      <animateMotion dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" path={d} />
    </circle>
  );
}

/** Three companies from one origin: a studio, a cloud, a fresh milk business. */
function Founder() {
  const branches = [
    { d: "M58,140 H100 Q116,140 116,124 V66 Q116,50 132,50 H226", y: 50, name: "Agnos Limited", dur: 3.4 },
    { d: "M58,140 H226", y: 140, name: "ZenDevz", dur: 2.6 },
    { d: "M58,140 H100 Q116,140 116,156 V214 Q116,230 132,230 H226", y: 230, name: "Goowali", dur: 3.4 },
  ];
  return (
    <>
      {branches.map((b, i) => (
        <Line key={b.name} d={b.d} i={i} live />
      ))}
      {/* Agnos Limited and Goowali are sister concerns. */}
      <Line d="M396,50 H408 V230 H396" i={3} dashed />
      <g className="ch-origin">
        <circle cx={44} cy={140} r={15} className="ch-pad" />
        <text x={44} y={145} textAnchor="middle" className="ch-text ch-strong">
          M
        </text>
      </g>
      {branches.map((b, i) => (
        <g key={b.name} className="ch-bloom" style={n(i)}>
          <rect x={226} y={b.y - 21} width={170} height={42} rx={13} className="ch-node" />
          <text x={244} y={b.y + 5.5} className="ch-text">
            {b.name}
          </text>
          <circle cx={378} cy={b.y} r={4} className="ch-dot" />
        </g>
      ))}
      {branches.map((b, i) => (
        <Packet key={b.name} d={b.d} dur={b.dur} begin={i * 0.8} />
      ))}
    </>
  );
}

/** Many requests in, one balanced ledger out. */
function Engineer() {
  const trunk = "H252";
  const lanes = [
    { d: `M14,30 H110 Q126,30 126,46 V114 Q126,130 142,130 ${trunk}`, dur: 3.1 },
    { d: `M14,80 H110 Q126,80 126,96 V114 Q126,130 142,130 ${trunk}`, dur: 2.5 },
    { d: `M14,130 ${trunk}`, dur: 2.2 },
    { d: `M14,180 H110 Q126,180 126,164 V146 Q126,130 142,130 ${trunk}`, dur: 2.8 },
    { d: `M14,230 H110 Q126,230 126,214 V146 Q126,130 142,130 ${trunk}`, dur: 3.4 },
  ];
  return (
    <>
      {lanes.map((l, i) => (
        <Line key={l.d} d={l.d} i={i} live={i % 2 === 0} />
      ))}
      <rect x={252} y={84} width={152} height={92} rx={16} className="ch-node" />
      {/* Debit and credit: two columns of the same height, and an equals sign between. */}
      <rect x={278} y={108} width={26} height={44} rx={5} className="ch-bar" style={n(0)} />
      <rect x={352} y={108} width={26} height={44} rx={5} className="ch-bar" style={n(1)} />
      <path d="M318,124 H338 M318,136 H338" pathLength={1} className="ch-draw ch-line ch-live ch-eq" />
      {lanes.map((l, i) => (
        <Packet key={l.d} d={l.d} dur={l.dur} begin={i * 0.55} />
      ))}
    </>
  );
}

/** Where a model lets people down, and the gap between two groups closing. */
function Researcher() {
  const upper = "M44,64 C130,58 230,92 404,122";
  const lower = "M44,208 C130,202 232,152 404,134";
  return (
    <>
      <path d={`${upper} L404,134 C232,152 130,202 44,208 Z`} className="ch-gap" />
      <Line d="M44,24 V236 H404" i={0} />
      <Line d={upper} i={1} live />
      <Line d={lower} i={2} live />
      <path d="M124,236 v6 M204,236 v6 M284,236 v6 M364,236 v6" className="ch-line ch-dashed" />
      <circle cx={44} cy={64} r={4.5} className="ch-dot" />
      <circle cx={44} cy={208} r={4.5} className="ch-dot" />
      <circle cx={404} cy={128} r={6} className="ch-pad" />
      {/* A probe sweeping the chart, reading the gap at each point (its motion lives in the researcher scene). */}
      <path d="M44,40 V224" pathLength={1} className="ch-line ch-live ch-probe" />
      <Packet d={upper} dur={3.6} />
      <Packet d={lower} dur={3.6} begin={0.4} />
    </>
  );
}

/** Three stretches of a life so far, drawn as a line with a stop for each year that changed it. */
function Person() {
  const stops = [
    { x: 74, year: "2024", note: "UIU" },
    { x: 210, year: "2025", note: "ZenDevz" },
    { x: 346, year: "2026", note: "Agnos, Goowali" },
  ];
  return (
    <>
      <Line d="M18,150 H402" i={0} live />
      {stops.map((s, i) => (
        <g key={s.year} className="ch-stop" style={n(i)}>
          <Line d={`M${s.x},150 V122`} i={i + 1} />
          <circle cx={s.x} cy={150} r={10} className="ch-pad" style={n(i)} />
          <circle cx={s.x} cy={150} r={4} className="ch-dot ch-lit" style={n(i)} />
          {i === stops.length - 1 && <circle cx={s.x} cy={150} r={10} className="ch-ring" />}
          <text x={s.x} y={108} textAnchor="middle" className="ch-text ch-strong ch-year">
            {s.year}
          </text>
          <text x={s.x} y={186} textAnchor="middle" className="ch-sub">
            {s.note}
          </text>
        </g>
      ))}
      <Packet d="M18,150 H402" dur={5.2} />
    </>
  );
}

/** The tonal panel every drawing sits in. */
export function ArtFrame({ viewBox, children }: { viewBox: string; children: React.ReactNode }) {
  return (
    <div className="chapter-panel">
      <svg viewBox={viewBox} aria-hidden="true" className="chapter-art">
        {children}
      </svg>
    </div>
  );
}

/**
 * Under every system's title: the load a system takes and what it serves, as two traces that scroll
 * by. The top one spikes; the one below barely moves. That is the job, drawn.
 */
export function SystemArt() {
  const reach = 560;
  // One period is 140 wide and ends where it began, so the scroll (translate by one period) loops unseen.
  const trace = (y: number, rise: number) => {
    const r = (v: number) => Math.round(v * 10) / 10;
    let d = `M-140,${y}`;
    for (let x = -140; x < reach; x += 140) {
      d += ` h30 l8 ${r(-rise)} l10 ${r(rise * 1.2)} l8 ${r(-rise * 0.6)} l8 ${r(rise * 0.4)} h76`;
    }
    return d;
  };
  return (
    <ArtFrame viewBox="0 0 420 200">
      <text x={14} y={16} className="ch-sub">
        Requests in
      </text>
      <text x={14} y={120} className="ch-sub">
        Served
      </text>
      <g className="sys-scroll">
        <path d={trace(76, 40)} className="ch-line sys-trace" />
        <path d={trace(160, 6)} className="ch-line ch-live sys-trace" />
      </g>
      <circle cx={406} cy={160} r={4} className="ch-dot sys-now" />
    </ArtFrame>
  );
}

/**
 * Under the title of the contact page: a brief leaving you, passing the three steps it goes through,
 * and arriving, where a ring answers. The envelope is SMIL traffic like the other drawings' packets.
 */
export function ContactArt() {
  const path = "M62,66 H358";
  const steps = [
    { x: 140, name: "Brief" },
    { x: 210, name: "Read" },
    { x: 280, name: "Build" },
  ];
  return (
    <ArtFrame viewBox="0 0 420 130">
      <Line d={path} live />
      {steps.map((s, i) => (
        <g key={s.name}>
          <circle cx={s.x} cy={66} r={9} className="ch-pad" style={n(i)} />
          <circle cx={s.x} cy={66} r={3.5} className="ch-dot" style={n(i)} />
          <text x={s.x} y={102} textAnchor="middle" className="ch-sub">
            {s.name}
          </text>
        </g>
      ))}
      <circle cx={40} cy={66} r={22} className="ch-pad" />
      <text x={40} y={72} textAnchor="middle" className="ch-text ch-strong">
        You
      </text>
      <circle cx={380} cy={66} r={22} className="ch-pad" />
      <circle cx={380} cy={66} r={22} className="ch-ring ch-ripple" />
      <text x={380} y={72} textAnchor="middle" className="ch-text ch-strong">
        M
      </text>
      <g className="chap-mail">
        <rect x={-9} y={-6.5} width={18} height={13} rx={3} className="ch-mail" />
        <path d="M-9,-5 L0,2 L9,-5" className="ch-mail-fold" />
        <animateMotion dur="4.5s" begin="1.6s" repeatCount="indefinite" path={path} keyPoints="0;1;1" keyTimes="0;0.6;1" calcMode="linear" />
      </g>
    </ArtFrame>
  );
}

const art: Record<PartId, () => React.JSX.Element> = { founder: Founder, engineer: Engineer, researcher: Researcher, person: Person };

/** The drawing for one part, in a tonal panel. It carries its name across the page change, from a chapter card to the top of its part. */
export function ChapterArt({ id }: { id: PartId }) {
  const Drawing = art[id];
  return (
    <Morph name={`art-${id}`}>
      <ArtFrame viewBox="0 0 420 270">
        <Drawing />
      </ArtFrame>
    </Morph>
  );
}
