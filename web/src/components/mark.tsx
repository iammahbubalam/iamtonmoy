import type { PartId } from "@/content/profile";

const order: PartId[] = ["founder", "engineer", "researcher", "person"];

/**
 * The brand mark: four squares, one for each part of the story.
 * The fourth, the person, is always in brand green: the parts add up to one person.
 * Inside a hovered `.group`, a green square steps through the four parts and lands on the person
 * (globals.css mark-hop); at rest it sits exactly on the person square.
 */
export function Mark({ active = "person", className = "size-5" }: { active?: PartId; className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      {order.map((id, i) => (
        <rect
          key={id}
          x={(i % 2) * 11}
          y={Math.floor(i / 2) * 11}
          width="9"
          height="9"
          rx="1.75"
          className={active === id ? "fill-brand" : "fill-ink"}
        />
      ))}
      {active === "person" && <rect className="mark-hop fill-brand" x="11" y="11" width="9" height="9" rx="1.75" />}
    </svg>
  );
}
