import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useUi } from "@/store/ui";

const PLANS = [
  {
    kicker: "Deneme",
    title: "30 gün",
    detail: "Kart gerekmez. Taahhüt yok. Tüm sektör modüllerini dene.",
    featured: false,
    cta: "Ücretsiz başla",
    action: "register" as const,
    items: [
      "Tüm sektör panelleri",
      "Temel asistan notları",
      "E-posta desteği",
    ],
  },
  {
    kicker: "Sembolik aylık",
    title: "$0.99",
    suffix: "/ ay",
    detail: "Küçük işletmenin yapay zekâya eşit erişmesi için bilinçli düşük eşik.",
    featured: true,
    cta: "Abone ol",
    action: "register" as const,
    items: [
      "Sınırsız ürün ve stok",
      "Akıllı hatırlatmalar",
      "Çoklu kullanıcı",
      "MIOS ve SpeakAndGo",
    ],
  },
  {
    kicker: "Sosyal fon",
    title: "Hedef",
    detail: "Sosyal pay oranı şirket onayı sonrası netleşir. Bu kart production taahhüdü değildir.",
    featured: false,
    cta: "Fonu incele",
    action: "manifesto" as const,
    items: [
      "Şeffaf harcama özeti hedefi",
      "Sosyal sorumluluk rozeti",
      "Topluluk etkinlikleri",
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
          Maymuncuk’u keşfet
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          İlk 30 gün ücretsiz. Sonra KOBİ’nin yanında duran sembolik bir aylık.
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
