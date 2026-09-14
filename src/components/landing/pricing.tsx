import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useUi } from "@/store/ui";

const PLANS = [
  {
    kicker: "Aylık",
    title: "399 ₺",
    suffix: "/ ay",
    detail: "2 işletme dahil. Tüm sektör modülleri, kasa, stok, Çiko asistan. Taahhüt yok, istediğin an iptal.",
    featured: true,
    cta: "Aylık başla",
    action: "register" as const,
    items: [
      "2 işletme / şube dahil",
      "Tüm sektör panelleri",
      "Hızlı kasa, POS, stok, Z raporu",
      "Çiko sesli operatör asistanı",
      "İstediğin an iptal",
    ],
  },
  {
    kicker: "Yıllık",
    title: "319 ₺",
    suffix: "/ ay (yıllık)",
    detail: "Yıllık öde, 2 ay bedava. Aylık 319 TL'ye düşer. 2 işletme dahil, tavan 50 USD.",
    featured: false,
    cta: "Yıllık kilitle",
    action: "register" as const,
    items: [
      "Aylığa göre 2 ay bedava",
      "Sınırsız ürün ve stok",
      "Çoklu kullanıcı",
      "MIOS ve SpeakAndGo",
      "Aylık 50 USD tavan garantisi",
    ],
  },
  {
    kicker: "Tavan garantisi",
    title: "Max 50 USD",
    suffix: "/ ay",
    detail: "Şube, ajans, reklam motoru eklense bile aylık toplam asla 50 USD'yi geçmez. Gizli maliyet yok.",
    featured: false,
    cta: "Tavanı gör",
    action: "register" as const,
    items: [
      "Sınırsız şube eklentisi",
      "64-72 kanallı reklam otomasyonu",
      "Etik Yapay Zekâ Akademisi denetimi",
      "Coğrafi SMS / WhatsApp",
      "Maksimum 50 USD / ay tavan",
    ],
  },
];

export function Pricing() {
  const openAuth = useUi((s) => s.openAuth);
  const setManifesto = useUi((s) => s.setManifesto);

  return (
    <section id="fiyat" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mx-auto mb-12 max-w-xl text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          Şeffaf fiyat
        </p>
        <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          399 TL/ay, 319 TL/yıl, 50 USD tavan
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          2 işletme dahil. Ciron ne kadar katlanırsa katlansın aylık toplam 50
          USD'yi aşmaz. Gizli maliyet, küçük punto yok.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {PLANS.map((plan) => (
          <div
            key={plan.kicker}
            className={cn(
              "flex flex-col rounded-xl border bg-card p-6",
              plan.featured
                ? "border-primary/50 shadow-[var(--shadow-border-hover)] md:-translate-y-2"
                : "border-border",
            )}
          >
            {plan.featured ? (
              <p className="mb-3 text-center text-xs font-semibold uppercase tracking-widest text-primary">
                En çok tercih edilen
              </p>
            ) : null}
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              {plan.kicker}
            </p>
            <p className="mt-2 font-display text-4xl font-semibold">
              {plan.title}
              {plan.suffix ? (
                <span className="ml-1 text-sm font-sans font-medium text-muted-foreground">
                  {plan.suffix}
                </span>
              ) : null}
            </p>
            <p className="mt-2 mb-6 text-sm text-muted-foreground">{plan.detail}</p>
            <ul className="mb-8 space-y-2.5 text-sm">
              {plan.items.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="size-4 shrink-0 text-good" />
                  {item}
                </li>
              ))}
            </ul>
            <Button
              className="mt-auto w-full"
              variant={plan.featured ? "default" : "outline"}
              onClick={() =>
                plan.action === "manifesto"
                  ? setManifesto(true)
                  : openAuth("register")
              }
            >
              {plan.cta}
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}
