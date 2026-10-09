const SCENES = [
  {
    id: "market",
    name: "Market",
    note: "Reyon, kasa, stok",
    wash: "#1d4e89",
  },
  {
    id: "restoran",
    name: "Restoran",
    note: "Masa, mutfak, sipariş",
    wash: "#7a3e3e",
  },
];

export function PanelsGrid() {
  return (
    <section id="paneller" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="grid gap-4 sm:grid-cols-2">
        {SCENES.map((scene) => (
          <figure
            key={scene.id}
            className="overflow-hidden rounded-2xl border border-border bg-card"
          >
            <div
              className="relative h-56 sm:h-72"
              style={{
                background: `linear-gradient(160deg, ${scene.wash} 0%, #12110e 70%)`,
              }}
            >
              <SectorScene id={scene.id} />
            </div>
            <figcaption className="px-4 py-3">
              <p className="text-sm font-semibold">{scene.name}</p>
              <p className="text-xs text-muted-foreground">{scene.note}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function SectorScene({ id }: { id: string }) {
  if (id === "market") {
    return (
      <svg viewBox="0 0 640 360" className="size-full" aria-hidden>
        <rect x="70" y="70" width="150" height="210" rx="8" fill="#d7c4a3" opacity="0.85" />
        <rect x="250" y="120" width="180" height="160" rx="8" fill="#efe6d6" opacity="0.75" />
        <rect x="460" y="90" width="110" height="190" rx="8" fill="#8aa0b8" opacity="0.55" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 640 360" className="size-full" aria-hidden>
      <rect x="80" y="150" width="200" height="24" rx="6" fill="#e7d7c3" />
      <circle cx="130" cy="210" r="28" fill="#c45b5b" opacity="0.7" />
      <circle cx="210" cy="210" r="28" fill="#c45b5b" opacity="0.45" />
      <rect x="340" y="80" width="200" height="180" rx="10" fill="#2a2420" opacity="0.55" />
    </svg>
  );
}
