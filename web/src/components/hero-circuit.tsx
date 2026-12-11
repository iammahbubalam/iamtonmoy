"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/*
 * The hero's circuit, on wide screens: signal lines come down the gap beside the portrait and plug
 * into its left edge, and, when the frame leaves room below it, leave its bottom edge to run out
 * under the text. Routed from the real
 * layout, so the lines meet the frame and clear the text at any width, and re-routed on resize.
 *
 * Mounted inside .hero-side, so it moves with the portrait as the hero scrolls away. Measured with
 * offset* (layout boxes), not getBoundingClientRect, which would include that scroll motion.
 */

type Point = [number, number];
type Trace = { d: string; dur: number };
type Circuit = { w: number; h: number; x: number; y: number; traces: Trace[]; pins: Point[] };

const RADIUS = 14; // corner radius, as on the closing band's lines
const SPEED = 120; // px per second, so long and short lines carry traffic at the same pace
const MIN_GUTTER = 96; // narrower than this, the gap beside the portrait keeps no lines

/** An orthogonal polyline as a path with rounded corners. */
function route(points: Point[]): Trace {
  const r = (n: number) => Math.round(n * 10) / 10;
  let d = `M${r(points[0][0])},${r(points[0][1])}`;
  let length = 0;
  for (let i = 1; i < points.length; i++) {
    const [px, py] = points[i - 1];
    const [x, y] = points[i];
    length += Math.abs(x - px) + Math.abs(y - py);
    const next = points[i + 1];
    if (!next) {
      d += ` L${r(x)},${r(y)}`;
      break;
    }
    const k = Math.min(RADIUS, Math.hypot(x - px, y - py) / 2, Math.hypot(next[0] - x, next[1] - y) / 2);
    const ax = x - Math.sign(x - px) * k;
    const ay = y - Math.sign(y - py) * k;
    const bx = x + Math.sign(next[0] - x) * k;
    const by = y + Math.sign(next[1] - y) * k;
    d += ` L${r(ax)},${r(ay)} Q${r(x)},${r(y)} ${r(bx)},${r(by)}`;
  }
  return { d, dur: Math.max(2.4, length / SPEED) };
}

/** An element's layout box relative to an ancestor, ignoring transforms. */
function boxIn(el: HTMLElement, ancestor: HTMLElement) {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = el;
  while (node && node !== ancestor) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}

function measure(side: HTMLElement): Circuit | null {
  const section = side.parentElement;
  const frame = side.querySelector<HTMLElement>(".hero-portrait");
  const copy = section?.querySelector<HTMLElement>(".hero-copy");
  if (!section || !frame || !copy || !matchMedia("(min-width: 1024px)").matches) return null;

  const F = boxIn(frame, section);
  const C = boxIn(copy, section);
  // The name, the lead and the facts are the widest text (the name is as wide as its one line); the column runs further.
  const measured = [...copy.querySelectorAll<HTMLElement>("h1, p, dl")].map((el) => boxIn(el, section));
  const textRight = Math.max(...measured.map((b) => b.x + b.w));
  const w = section.offsetWidth;
  const h = section.offsetHeight;
  const bottom = F.y + F.h;
  const traces: Trace[] = [];
  const pins: Point[] = [];

  // Down the gap, into the frame's left edge. The lane nearest the frame turns in highest, so no
  // two lines cross, and every lane ends above the frame's bottom, clear of the lines below it.
  // The frame is an arch: its edge is straight only below the curve, so pads sit down there.
  const gap = F.x - textRight;
  if (gap >= MIN_GUTTER) {
    const lane = (t: number) => textRight + gap * t;
    const curve = Math.min(parseFloat(getComputedStyle(frame).borderTopLeftRadius) || 0, F.w / 2, F.h / 2);
    const at = (t: number) => F.y + curve + (F.h - curve) * (0.04 + 0.6 * t);
    traces.push(route([[lane(0.8), 0], [lane(0.8), at(0.2)], [F.x, at(0.2)]]));
    traces.push(route([[lane(0.56), 0], [lane(0.56), at(0.44)], [F.x, at(0.44)]]));
    traces.push(route([[lane(0.24), 0], [lane(0.24), at(0.12)], [lane(0.36), at(0.12)], [lane(0.36), at(0.68)], [F.x, at(0.68)]]));
    pins.push([F.x, at(0.2)], [F.x, at(0.44)], [F.x, at(0.68)]);
  }

  // Out of the frame's bottom edge, then left under the text, below whichever ends lower.
  const floor = Math.max(bottom, C.y + C.h);
  const room = h - floor;
  if (room >= 40) {
    const a = F.x + F.w * 0.14;
    const b = F.x + F.w * 0.27;
    const c = F.x + F.w * 0.8;
    const jog = F.x - Math.max(gap, 0) * 0.5;
    const y1 = floor + room * 0.3;
    const y2 = floor + room * 0.55;
    const y3 = floor + room * 0.8;
    traces.push(route([[a, bottom], [a, y1], [0, y1]]));
    traces.push(route([[b, bottom], [b, y2], [jog, y2], [jog, y3], [0, y3]]));
    traces.push(route([[c, bottom], [c, h]]));
    pins.push([a, bottom], [b, bottom], [c, bottom]);
  }

  const S = boxIn(side, section);
  return { w, h, x: -S.x, y: -S.y, traces, pins };
}

export function HeroCircuit() {
  const ref = useRef<SVGSVGElement>(null);
  const [circuit, setCircuit] = useState<Circuit | null>(null);

  useEffect(() => {
    const svg = ref.current;
    const side = svg?.parentElement;
    if (!svg || !side?.parentElement) return;

    // A ResizeObserver reports once on observe, so this also draws the first route.
    const resize = new ResizeObserver(() => setCircuit(measure(side)));
    resize.observe(side.parentElement);

    // Traffic only runs while the hero is on screen.
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) svg.unpauseAnimations();
      else svg.pauseAnimations();
    });
    seen.observe(side.parentElement);

    return () => {
      resize.disconnect();
      seen.disconnect();
    };
  }, []);

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      className="hero-circuit pointer-events-none absolute -z-10 hidden overflow-visible lg:block"
      style={circuit ? { left: circuit.x, top: circuit.y, width: circuit.w, height: circuit.h } : undefined}
      viewBox={circuit ? `0 0 ${circuit.w} ${circuit.h}` : undefined}
    >
      {circuit?.traces.map((t, i) => (
        <path key={i} d={t.d} pathLength={1} className="circuit-trace" style={{ "--i": i } as CSSProperties} />
      ))}
      {circuit?.pins.map(([x, y], i) => (
        <circle key={`pin-${i}`} cx={x} cy={y} r={3} className="circuit-pin" style={{ "--i": i } as CSSProperties} />
      ))}
      {circuit?.traces.map((t, i) =>
        [0, 1, 2].map((k) => (
          <circle key={`${i}-${k}`} r={[2.5, 1.9, 1.3][k]} opacity={[1, 0.45, 0.2][k]} className="circuit-packet">
            <animateMotion dur={`${t.dur}s`} begin={`${i * 0.9 - k * 0.08}s`} repeatCount="indefinite" path={t.d} />
          </circle>
        )),
      )}
    </svg>
  );
}
