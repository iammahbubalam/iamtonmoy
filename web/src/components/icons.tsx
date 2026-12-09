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

export const Chevron = ({ className = "size-4" }: P) => (
  <svg viewBox="0 0 16 16" className={`chev ${className}`} {...base}>
    <path d="M4 6l4 4 4-4" />
  </svg>
);

export const Download = ({ className = "size-4" }: P) => (
  <svg viewBox="0 0 16 16" className={className} {...base}>
    <path d="M8 2.5v8M4.5 7.5L8 11l3.5-3.5M3 13.5h10" />
  </svg>
);
