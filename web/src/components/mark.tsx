import type { CSSProperties } from "react";
import type { PartId } from "@/content/profile";

/** The four squares in reading order: one for each part of the story. */
const order: PartId[] = ["founder", "engineer", "researcher", "person"];
/** The same squares clockwise from the top left: the route the green square tours. */
const ring: PartId[] = ["founder", "engineer", "person", "researcher"];

const at = (id: PartId) => {
  const i = order.indexOf(id);
  return [(i % 2) * 11, Math.floor(i / 2) * 11] as const;
};

/**
 * The brand mark: four squares, one for each part of the story, and a green square on the part
 * you are in. At home it rests on the person, the fourth: the parts add up to one person.
 *
 * Motion (globals.css .mark-*): on first load the squares assemble and the green one lands; moving
 * to another part it glides there along the grid, across then down, and rings as it lands; on
 * hover it tours the four squares clockwise and comes back. The tour's stops are --x0..--x3 and
 * --y0..--y3, clockwise from the current square.
 */
export function Mark({ active = "person", className = "size-5" }: { active?: PartId; className?: string }) {
  const start = ring.indexOf(active);
  const stops: Record<string, string> = {};
  for (let k = 0; k < 4; k++) {
    const [x, y] = at(ring[(start + k) % 4]);
    stops[`--x${k}`] = `${x}px`;
    stops[`--y${k}`] = `${y}px`;
  }

  return (
    <svg viewBox="0 0 20 20" className={`mark ${className}`} style={stops as CSSProperties} aria-hidden="true">
      {order.map((id, i) => {
        const [x, y] = at(id);
        return (
          <rect
            key={id}
            x={x}
            y={y}
            width="9"
            height="9"
            rx="1.75"
            className="mark-tile fill-ink"
            style={{ "--i": i } as CSSProperties}
          />
        );
      })}
      <rect key={active} className="mark-ping" width="9" height="9" rx="1.75" />
      <g className="mark-x">
        <rect className="mark-dot fill-brand" width="9" height="9" rx="1.75" />
      </g>
    </svg>
  );
}
