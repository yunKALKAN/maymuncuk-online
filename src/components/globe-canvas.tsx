const DOTS: { cx: number; cy: number; r: number; o: number }[] = [
  { cx: 200, cy: 72, r: 2.2, o: 0.55 },
  { cx: 248, cy: 88, r: 2.4, o: 0.7 },
  { cx: 292, cy: 118, r: 2, o: 0.45 },
  { cx: 318, cy: 168, r: 2.6, o: 0.8 },
  { cx: 308, cy: 222, r: 2.1, o: 0.5 },
  { cx: 268, cy: 268, r: 2.5, o: 0.75 },
  { cx: 214, cy: 304, r: 2, o: 0.4 },
  { cx: 152, cy: 292, r: 2.3, o: 0.65 },
  { cx: 108, cy: 248, r: 2.1, o: 0.5 },
  { cx: 88, cy: 190, r: 2.6, o: 0.85 },
  { cx: 108, cy: 132, r: 2, o: 0.45 },
  { cx: 152, cy: 92, r: 2.2, o: 0.6 },
  { cx: 200, cy: 128, r: 1.8, o: 0.35 },
  { cx: 236, cy: 158, r: 2.4, o: 0.7 },
  { cx: 176, cy: 176, r: 2.8, o: 0.9 },
  { cx: 220, cy: 214, r: 2.2, o: 0.6 },
  { cx: 164, cy: 228, r: 2, o: 0.5 },
  { cx: 124, cy: 184, r: 1.7, o: 0.35 },
];

export function GlobeCanvas() {
  return (
    <svg
      viewBox="0 0 400 400"
      className="absolute inset-0 size-full pointer-events-none"
      aria-hidden
    >
      <circle
        cx="200"
        cy="200"
        r="168"
        fill="none"
        stroke="var(--color-primary)"
        strokeOpacity="0.22"
        strokeDasharray="4 8"
        className="origin-center motion-safe:animate-[spin_48s_linear_infinite]"
      />
      <circle
        cx="200"
        cy="200"
        r="148"
        fill="color-mix(in oklab, var(--color-primary) 6%, transparent)"
        stroke="var(--color-steel)"
        strokeOpacity="0.28"
      />
      <ellipse
        cx="200"
        cy="200"
        rx="148"
        ry="48"
        fill="none"
        stroke="var(--color-primary)"
        strokeOpacity="0.28"
      />
      <ellipse
        cx="200"
        cy="200"
        rx="148"
        ry="96"
        fill="none"
        stroke="var(--color-steel)"
        strokeOpacity="0.18"
      />
      <ellipse
        cx="200"
        cy="200"
        rx="52"
        ry="148"
        fill="none"
        stroke="var(--color-primary)"
        strokeOpacity="0.22"
      />
      <ellipse
        cx="200"
        cy="200"
        rx="104"
        ry="148"
        fill="none"
        stroke="var(--color-steel)"
        strokeOpacity="0.16"
      />
      <line
        x1="52"
        y1="200"
        x2="348"
        y2="200"
        stroke="var(--color-primary)"
        strokeOpacity="0.2"
      />
      <line
        x1="200"
        y1="52"
        x2="200"
        y2="348"
        stroke="var(--color-steel)"
        strokeOpacity="0.16"
      />
      {DOTS.map((d, i) => (
        <circle
          key={i}
          cx={d.cx}
          cy={d.cy}
          r={d.r}
          fill="var(--color-primary)"
          fillOpacity={d.o}
        />
      ))}
    </svg>
  );
}
