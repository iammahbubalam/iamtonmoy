type P = { className?: string };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const ArrowRight = ({ className = "size-4" }: P) => (
  <svg viewBox="0 0 16 16" className={className} {...base}>
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

export const ArrowUpRight = ({ className = "size-3.5" }: P) => (
  <svg viewBox="0 0 16 16" className={className} {...base}>
    <path d="M5 11l6-6M6 5h5v5" />
  </svg>
);

export const ArrowLeft = ({ className = "size-4" }: P) => (
  <svg viewBox="0 0 16 16" className={className} {...base}>
    <path d="M13 8H3M7 4L3 8l4 4" />
  </svg>
);

export const ArrowUp = ({ className = "size-4" }: P) => (
  <svg viewBox="0 0 16 16" className={className} {...base}>
    <path d="M8 13V3M4 7l4-4 4 4" />
  </svg>
);

export const Chevron = ({ className = "size-4" }: P) => (
  <svg viewBox="0 0 16 16" className={`chev ${className}`} {...base}>
    <path d="M4 6l4 4 4-4" />
  </svg>
);

/** The arrow dips towards the tray when its link or button is hovered (globals.css .dl-arrow). */
export const Download = ({ className = "size-4" }: P) => (
  <svg viewBox="0 0 16 16" className={className} {...base}>
    <path className="dl-arrow" d="M8 2.5v8M4.5 7.5L8 11l3.5-3.5" />
    <path d="M3 13.5h10" />
  </svg>
);

export const Sun = ({ className = "size-4" }: P) => (
  <svg viewBox="0 0 16 16" className={className} {...base}>
    <circle cx="8" cy="8" r="2.75" />
    <path d="M8 1.5v1.25M8 13.25v1.25M1.5 8h1.25M13.25 8h1.25M3.4 3.4l.9.9M11.7 11.7l.9.9M3.4 12.6l.9-.9M11.7 4.3l.9-.9" />
  </svg>
);

export const Moon = ({ className = "size-4" }: P) => (
  <svg viewBox="0 0 16 16" className={className} {...base}>
    <path d="M13.5 9.6A5.75 5.75 0 0 1 6.4 2.5a5.75 5.75 0 1 0 7.1 7.1Z" />
  </svg>
);

const pass = { right: ArrowRight, left: ArrowLeft, "up-right": ArrowUpRight };

/**
 * An arrow that passes through on hover: it leaves in the direction it points and a fresh one
 * arrives from the opposite side (globals.css .pass). Triggered by a hovered link or `.group`.
 */
export const PassArrow = ({ to = "right", className = "size-4" }: P & { to?: keyof typeof pass }) => {
  const Icon = pass[to];
  return (
    <span className={`pass pass-${to} ${className}`} aria-hidden="true">
      <Icon className="size-full" />
      <Icon className="size-full" />
    </span>
  );
};
