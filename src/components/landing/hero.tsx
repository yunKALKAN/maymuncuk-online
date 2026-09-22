import { ArrowRight, Layers, LayoutGrid, Timer, TrendingUp } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { BrandMark } from "@/components/brand-mark";
import { GlobeCanvas } from "@/components/globe-canvas";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { startPanelHandoff } from "@/lib/server/handoff";
import { useUi } from "@/store/ui";

const STATS = [
  {
    icon: Timer,
    title: "5 dakikada hazır",
    detail: "Kodsuz hızlı kurulum",
  },
  {
    icon: TrendingUp,
    title: "Verimlilik hedefi",
    detail: "Süreç kazancı ölçülecek",
  },
  {
    icon: Layers,
    title: "Her sektöre özel",
    detail: "Hazır panel şablonları",
  },
  {
    icon: TrendingUp,
    title: "50 USD tavan",
    detail: "Şube artsa da tavan sabit",
  },
];

export function Hero() {
  const openAuth = useUi((s) => s.openAuth);
  const [busy, setBusy] = useState(false);

  const start = async () => {
    setBusy(true);
    try {
      const res = await startPanelHandoff({ data: { sectorKey: "market" } });
      if (!res.configured || !res.token || !res.url) {
        toast.info("Panel henüz bağlı değil", {
          description:
            res.reason ??
            "PANEL_HANDOFF_URL ve PANEL_HANDOFF_SECRET ayarla. Şimdilik kayıtla devam.",
        });
        openAuth("register");
        return;
      }
      const target = new URL(res.url);
      target.searchParams.set("handoff", res.token);
      window.location.assign(target.toString());
    } catch (err) {
      toast.error("Panel başlatılamadı", {
        description: err instanceof Error ? err.message : "Tekrar dene.",
      });
      openAuth("register");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="anasayfa" className="relative scroll-mt-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          <Badge variant="brass" className="mx-auto lg:mx-0">
            <span className="size-1.5 rounded-full bg-steel" />
            MucizeWORK ekosistemi · akıllı işletim sistemi
          </Badge>
          <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Maymuncuk
            <sup className="ml-1 text-[0.4em] text-primary">™</sup>
            <br />
            işletim sistemi ile
            <br />
            <span className="text-primary">daha fazla mümkün.</span>
          </h1>
          <p className="mx-auto max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
            İşletmeler için yapay zekâ destekli hazır paneller, akıllı yönetim
            araçları ve ölçülebilir sonuçlar. Maymuncuk, KOBİ'nizi büyütmek için
            tasarlandı. Aylık 399 TL, yıllık 319 TL, tavan 50 USD.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start">
            <Button size="lg" onClick={start} disabled={busy}>
              {busy ? "Bağlanıyor…" : "399 TL ile başla"}
              <ArrowRight className="ml-0.5" />
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#paneller">
                <LayoutGrid />
                Panelleri keşfet
              </a>
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-3 border-t border-border pt-6 sm:grid-cols-4">
            {STATS.map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-border bg-surface p-3 text-center"
              >
                <item.icon className="mx-auto mb-2 size-4 text-primary" />
                <p className="text-xs font-bold text-foreground">{item.title}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 relative mx-auto flex w-full max-w-md items-center justify-center py-6 lg:min-h-[28rem] lg:py-0">
          <div className="relative mx-auto aspect-square w-[min(100%,22rem)] sm:w-[min(100%,26rem)]">
            <GlobeCanvas />
            <button
              type="button"
              onClick={() =>
                toast("Maymuncuk™ asistanı selam veriyor.", {
                  description: "Resmi maskot lisanslıdır. Marka kitini açın.",
                })
              }
              className="absolute left-1/2 top-1/2 z-10 size-40 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full transition-[transform] duration-[var(--motion-fast)] ease-[var(--ease-out)] hover:scale-[1.03] sm:size-52"
            >
              <BrandMark variant="hero" size={208} />
              <span className="sr-only">
                Maymuncuk resmi maskot
              </span>
            </button>
            <div className="absolute left-0 top-4 hidden rounded-md border border-primary/30 bg-card px-3 py-2 text-xs shadow-[var(--shadow-border)] sm:flex sm:items-center sm:gap-2">
              <span className="size-2 rounded-full bg-good" />
              KOBİ yapay zekâsı aktif
            </div>
            <div className="absolute bottom-6 right-0 hidden max-w-40 rounded-md border border-border bg-card px-3 py-2 text-xs italic text-muted-foreground shadow-[var(--shadow-border)] sm:block">
              “Küçük işletmeler büyük gelecekler yaratır.”
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
