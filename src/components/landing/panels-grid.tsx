import {
  Building2,
  CalendarCheck,
  ChevronRight,
  HeartPulse,
  ShoppingBasket,
  Sparkles,
  Store,
  UtensilsCrossed,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  CATEGORIES,
  SECTORS,
  type Sector,
  type SectorCategory,
} from "@/lib/sectors";
import { cn } from "@/lib/utils";
import { useUi } from "@/store/ui";

const ICONS: Record<string, typeof Store> = {
  market: ShoppingBasket,
  restaurant: UtensilsCrossed,
  salon: Sparkles,
  hotel: Building2,
  wedding: CalendarCheck,
  health: HeartPulse,
};

export function PanelsGrid() {
  const [filter, setFilter] = useState<"all" | SectorCategory>("all");
  const openDemo = useUi((s) => s.openDemo);
  const visible =
    filter === "all" ? SECTORS : SECTORS.filter((s) => s.category === filter);

  return (
    <section id="paneller" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">
            İşletmene özel
          </p>
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Sektör panelleri
          </h2>
          <p className="mt-2 max-w-lg text-sm text-muted-foreground">
            Her panel o sektörün günlük gerçeğine göre kurulur. İncele, dene, kendi
            iş adınla aç.
          </p>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setFilter(c.id)}
              className={cn(
                "h-11 shrink-0 rounded-md px-4 text-xs font-semibold transition-[background-color,color] duration-[var(--motion-quick)]",
                filter === c.id
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((sector) => (
          <PanelCard
            key={sector.id}
            sector={sector}
            onOpen={() => openDemo(sector.id)}
          />
        ))}
      </div>
    </section>
  );
}

function PanelCard({ sector, onOpen }: { sector: Sector; onOpen: () => void }) {
  const Icon = ICONS[sector.id] ?? Store;
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-border)] transition-[box-shadow] duration-[var(--motion-quick)] hover:shadow-[var(--shadow-border-hover)]">
      <div
        className="relative h-28 overflow-hidden"
        style={{
          background: `linear-gradient(145deg, color-mix(in oklab, var(--color-primary) 22%, #121821), #0c1017)`,
        }}
      >
        <div className="absolute inset-0 opacity-40">
          <SectorPattern id={sector.id} />
        </div>
        <span className="absolute right-3 top-3 rounded-full border border-border bg-background/80 px-2.5 py-1 text-xs font-semibold">
          {sector.tag}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4 pt-0">
        <div className="-mt-5 mb-3 flex size-10 items-center justify-center rounded-md border border-border bg-elevated">
          <Icon className="size-4 text-primary" />
        </div>
        <h3 className="text-base font-semibold">{sector.name}</h3>
        <p className="mt-1.5 mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
          {sector.summary}
        </p>
        <Button variant="secondary" className="w-full" onClick={onOpen}>
          Paneli incele
          <ChevronRight />
        </Button>
      </div>
    </article>
  );
}

function SectorPattern({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 400 160" className="size-full" aria-hidden>
      {id === "market" ? (
        <>
          <rect x="24" y="28" width="70" height="90" rx="6" fill="currentColor" className="text-primary/30" />
          <rect x="110" y="48" width="70" height="70" rx="6" fill="currentColor" className="text-foreground/10" />
          <rect x="196" y="20" width="90" height="110" rx="6" fill="currentColor" className="text-primary/20" />
        </>
      ) : id === "restaurant" ? (
        <>
          <circle cx="80" cy="80" r="36" fill="currentColor" className="text-primary/25" />
          <circle cx="200" cy="70" r="50" fill="currentColor" className="text-foreground/10" />
          <rect x="270" y="40" width="80" height="80" rx="40" fill="currentColor" className="text-primary/20" />
        </>
      ) : id === "hotel" ? (
        <>
          <rect x="40" y="20" width="50" height="120" fill="currentColor" className="text-primary/25" />
          <rect x="110" y="50" width="50" height="90" fill="currentColor" className="text-foreground/10" />
          <rect x="180" y="10" width="70" height="130" fill="currentColor" className="text-primary/20" />
        </>
      ) : (
        <>
          <circle cx="120" cy="80" r="54" fill="currentColor" className="text-primary/20" />
          <circle cx="260" cy="70" r="34" fill="currentColor" className="text-foreground/10" />
        </>
      )}
    </svg>
  );
}
