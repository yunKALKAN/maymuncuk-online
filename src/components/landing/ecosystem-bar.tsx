const ITEMS = [
  { name: "Maymuncuk", href: "https://maymuncuk.online", tag: "Kapı" },
  { name: "MIOS", href: "https://mios.company", tag: "İşletim katmanı" },
  { name: "MucizeWORK", href: "https://mucizework.com", tag: "Çatı ekosistem" },
  { name: "Web6XIS", href: "https://web6xis.com", tag: "Altyapı" },
  { name: "MucizeGPT", href: "https://mucizegpt.com.tr", tag: "Yapay zekâ" },
  { name: "SpeakAndGo", href: "https://speakandgo.com.tr", tag: "Sesli asistan" },
  { name: "DriverLoad", href: "https://driverload.com.tr", tag: "Sürücü" },
  { name: "ChatMIOS", href: "https://chatmios.fun", tag: "Sohbet" },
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
              <a
                href={item.href}
                target="_blank"
                rel="noopener"
                className="flex items-center gap-2"
              >
                <span className="size-2 rounded-full bg-primary" />
                <span className="text-sm font-semibold">{item.name}</span>
                <span className="rounded-sm bg-elevated px-1.5 py-0.5 text-xs text-muted-foreground">
                  {item.tag}
                </span>
              </a>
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
