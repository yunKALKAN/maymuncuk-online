import { Cpu, MessageSquareText, Rocket } from "lucide-react";

const STEPS = [
  {
    n: "01",
    icon: MessageSquareText,
    title: "İhtiyacını belirt",
    body: "İşletme türünü ve günlük tıkanıklığı seç. Kod yok, keşif toplantısı yok.",
  },
  {
    n: "02",
    icon: Cpu,
    title: "Panel kurulur",
    body: "Maymuncuk o sektöre ait modülleri, uyarıları ve şablonları hazırlar.",
  },
  {
    n: "03",
    icon: Rocket,
    title: "Aynı gün kullan",
    body: "Telefondan veya masadan ciroyu, stoğu ve randevuyu tek yerden yönet.",
  },
];

export function HowItWorks() {
  return (
    <section id="nasil" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="rounded-xl border border-border bg-card px-5 py-10 sm:px-10">
        <div className="mx-auto mb-10 max-w-xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Üç adım
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Maymuncuk nasıl çalışır?
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Teknik kurulum yok. Panel, dakikalar içinde işletmenin ritmine oturur.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {STEPS.map((step) => (
            <div
              key={step.n}
              className="rounded-lg border border-border bg-surface p-5"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="font-display text-sm text-primary">{step.n}</span>
                <step.icon className="size-5 text-muted-foreground" />
              </div>
              <h3 className="text-base font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
