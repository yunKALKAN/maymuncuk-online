import { Award, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUi } from "@/store/ui";

const POINTS = [
  "Veri işletmede kalır",
  "Algoritmalar sade ve açıklanır",
  "Sosyal pay oranı şirket onayı bekliyor",
];

export function Ethics() {
  const setManifesto = useUi((s) => s.setManifesto);

  return (
    <section
      id="etik"
      className="scroll-mt-20 border-y border-border bg-surface py-16"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Etik yapay zekâ
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Sadece işletme için değil,
            <span className="italic text-primary"> daha düzgün bir gelecek için.</span>
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            MucizeWORK teknolojiyi yalnızca ciro için kullanmaz. Küçük esnafın
            emeğini görünür kılmak, veriyi satmamak ve gençlik fonunu beslemek
            taahhüdün parçasıdır.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {POINTS.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Check className="size-4 text-good" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-4">
          <div className="rounded-xl border border-border bg-card p-6 text-center">
            <Award className="mx-auto mb-3 size-8 text-primary" />
            <p className="font-display text-2xl font-semibold">Sosyal pay hedefi</p>
            <p className="mt-2 mb-5 text-sm text-muted-foreground">
              Kesin oran şirket onayı sonrası production'a işlenir. Bu kart bir
              taahhüt oranı kilitlemez.
            </p>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => setManifesto(true)}
            >
              Manifestoyu oku
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
