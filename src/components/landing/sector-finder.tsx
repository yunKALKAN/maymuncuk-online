import {
  Building2,
  CalendarCheck,
  HeartPulse,
  ShoppingBasket,
  Sparkles,
  Store,
  UtensilsCrossed,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SECTORS, type Sector } from "@/lib/sectors";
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

export function SectorFinder() {
  const id = useUi((s) => s.finderSectorId);
  const setId = useUi((s) => s.setFinderSector);
  const sector = SECTORS.find((s) => s.id === id) ?? SECTORS[0];
  const openAuth = useUi((s) => s.openAuth);
  const openDemo = useUi((s) => s.openDemo);

  return (
    <section id="bulucu" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="rounded-xl border border-border bg-card p-5 sm:p-8">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <Badge variant="brass" className="mb-3">
            Akıllı asistan tavsiyesi
          </Badge>
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            İşletmene en uygun paneli keşfet
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Sektörünü seç; Maymuncuk senin için ideal panel yapılandırmasını
            göstersin. Akıllı Panel Bulucu’yu kullanarak ilerlersin.
          </p>
        </div>

        <div className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {SECTORS.map((s) => (
            <SectorTab
              key={s.id}
              sector={s}
              active={s.id === id}
              onSelect={() => setId(s.id)}
            />
          ))}
        </div>

        <div className="rounded-lg border border-border bg-surface p-5 sm:p-7">
          <div className="flex flex-col gap-6 pb-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-xl space-y-3">
              <p className="text-xs font-extrabold uppercase tracking-widest text-primary">
                Önerilen çözüm mimarisi
              </p>
              <h3 className="text-2xl font-extrabold">
                {sector.name} paneli
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {sector.why}
              </p>
            </div>
            <div className="flex w-full flex-col gap-2 lg:w-56">
              <Button onClick={() => openDemo(sector.id)}>Canlı demoyu aç</Button>
              <Button
                variant="outline"
                onClick={() => openAuth("register", sector.id)}
              >
                Bu panelle başla
              </Button>
            </div>
          </div>
          <div className="grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
            <ul className="space-y-2">
              {sector.modules.map((m) => (
                <li
                  key={m}
                  className="flex items-start gap-2 text-sm text-foreground"
                >
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-steel" />
                  {m}
                </li>
              ))}
            </ul>
            <div className="flex flex-col justify-center rounded-md border border-border bg-card p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">
                Beklenen KOBİ etkisi
              </p>
              <p className="mt-1 text-sm font-extrabold text-good">{sector.roi}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Panel, işletme verilerinizle kısa sürede uyumlu hale gelir.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectorTab({
  sector,
  active,
  onSelect,
}: {
  sector: Sector;
  active: boolean;
  onSelect: () => void;
}) {
  const Icon = ICONS[sector.id] ?? Store;
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "flex min-h-11 flex-col items-center gap-1.5 rounded-md border px-2 py-3 text-center text-xs font-semibold transition-[background-color,border-color,color] duration-[var(--motion-quick)] ease-[var(--ease-out)]",
        active
          ? "border-primary/50 bg-primary/10 text-foreground"
          : "border-border bg-surface text-muted-foreground hover:border-border-strong hover:text-foreground",
      )}
    >
      <Icon className="size-4" />
      {sector.shortName}
    </button>
  );
}
