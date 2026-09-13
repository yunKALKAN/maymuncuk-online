const ITEMS = [
  { name: "SpeakAndGo", tag: "Sesli asistan" },
  { name: "MIOS", tag: "İşletim katmanı" },
  { name: "MucizeWORK", tag: "Çatı ekosistem" },
];

export function EcosystemBar() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
      <div className="flex flex-col items-center justify-between gap-4 rounded-xl border border-border bg-card px-5 py-4 md:flex-row">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {ITEMS.map((item, i) => (
            <div key={item.name} className="flex items-center gap-6">
              {i > 0 ? (
                <span className="hidden h-4 w-px bg-border sm:block" />
              ) : null}
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-primary" />
                <span className="text-sm font-semibold">{item.name}</span>
                <span className="rounded-sm bg-elevated px-1.5 py-0.5 text-xs text-muted-foreground">
                  {item.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-muted-foreground md:text-right">
          Teknoloji insan için · adil ve sade bir ritim
        </p>
      </div>
    </section>
  );
}
