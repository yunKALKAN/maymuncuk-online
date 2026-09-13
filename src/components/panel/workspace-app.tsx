import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  Bell,
  LogOut,
  Plus,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { BrandMark } from "@/components/brand-mark";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { COPYRIGHT } from "@/lib/brand";
import type { CikoModuleId } from "@/lib/ciko/contract";
import { getSector } from "@/lib/sectors";
import { cn } from "@/lib/utils";
import { useCiko } from "@/store/ciko";
import { useWorkspace, type Workspace } from "@/store/workspace";

type Sale = { id: number; name: string; amount: number; at: string };

const MODULES: { id: CikoModuleId; label: string }[] = [
  { id: "sales", label: "Satış" },
  { id: "critical-stock", label: "Kritik stok" },
  { id: "cashier", label: "Kasa" },
  { id: "orders", label: "Sipariş" },
];

export function WorkspaceApp({ workspace }: { workspace: Workspace }) {
  const sector = getSector(workspace.sectorId);
  const navigate = useNavigate();
  const clear = useWorkspace((s) => s.clear);
  const demo = sector.demo;
  const moduleId = useCiko((s) => s.moduleId);
  const setModule = useCiko((s) => s.setModule);
  const setLive = useCiko((s) => s.setLive);

  const seedCiro = Number(demo.ciro.replace(/\./g, "").replace(",", ".")) || 0;
  const [ciro, setCiro] = useState(seedCiro);
  const [sales, setSales] = useState<Sale[]>(() =>
    demo.products.slice(0, 3).map((p, i) => ({
      id: i + 1,
      name: p.name,
      amount: p.price,
      at: `${3 + i * 7} dk önce`,
    })),
  );
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState(demo.aiNote);

  const low = useMemo(
    () => sector.demo.products.filter((p) => p.stock < 8),
    [sector],
  );

  useEffect(() => {
    setLive({
      ciro,
      salesCount: sales.length,
      lowStock: low.map((p) => ({ name: p.name, stock: p.stock })),
    });
  }, [ciro, sales.length, low, setLive]);

  const addSale = () => {
    const n = name.trim() || sector.demo.products[0].name;
    const a = Number(amount.replace(",", ".")) || sector.demo.products[0].price;
    setSales((prev) => [
      { id: Date.now(), name: n, amount: a, at: "şimdi" },
      ...prev,
    ]);
    setCiro((c) => c + a);
    setName("");
    setAmount("");
    toast.success("Satış işlendi", { description: `${n} · ₺${formatTry(a)}` });
  };

  const ask = () => {
    const replies = [
      `${workspace.businessName} için bugün ciro ${formatTry(ciro)} ₺. ${low.length} kalemde stok eşiği yakın.`,
      "Yarın teslim penceresi 08:00–11:00. Kritik SKT’leri öne alın.",
      "Öğleden sonra yoğunluk bekleniyor — ikinci kasa veya uzman açılabilir.",
    ];
    setNote(replies[Math.floor(Math.random() * replies.length)]);
  };

  const signOut = () => {
    clear();
    navigate({ to: "/" });
  };

  const view = moduleId === "products" || moduleId === "dashboard" ? "sales" : moduleId;

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <BrandMark size={36} />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">
                {workspace.businessName}
              </p>
              <p className="text-xs text-muted-foreground">
                {sector.shortName} paneli · demo
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/">
                <ArrowLeft />
                <span className="hidden sm:inline">Site</span>
              </Link>
            </Button>
            <Button variant="outline" size="sm" onClick={signOut}>
              <LogOut />
              <span className="hidden sm:inline">Çıkış</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Kpi label={demo.ciroLabel} value={`₺${formatTry(ciro)}`} accent="good" />
          <Kpi label="Kayıtlı satış" value={String(sales.length)} />
          <Kpi label={demo.alertLabel} value={`${low.length} kalem`} accent="warn" />
          <Kpi label="Çiko" value="Hazır" accent="steel" />
        </div>

        <div className="flex flex-wrap gap-2">
          {MODULES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setModule(m.id)}
              className={cn(
                "h-9 rounded-md border px-3 text-xs font-semibold",
                view === m.id
                  ? "border-primary/50 bg-primary/10 text-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <section className="lg:col-span-2 rounded-xl border border-border bg-card p-4 sm:p-5">
            {view === "sales" ? (
              <SalesView
                sales={sales}
                name={name}
                amount={amount}
                setName={setName}
                setAmount={setAmount}
                addSale={addSale}
              />
            ) : null}
            {view === "critical-stock" ? <CriticalView low={low} /> : null}
            {view === "cashier" ? (
              <CashierView ciro={ciro} salesCount={sales.length} />
            ) : null}
            {view === "orders" ? <OrderView low={low} /> : null}
          </section>

          <div className="space-y-4">
            <section className="rounded-xl border border-border bg-card p-4 sm:p-5">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                <Sparkles className="size-4 text-primary" />
                Çiko notu
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {note}
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-4 w-full"
                onClick={ask}
              >
                Yeni öneri
              </Button>
            </section>

            <section className="rounded-xl border border-border bg-card p-4 sm:p-5">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                <Bell className="size-4 text-primary" />
                Stok ve uyarı
              </div>
              <ul className="space-y-2">
                {sector.demo.products.map((p) => (
                  <li
                    key={p.name}
                    className="flex items-center justify-between text-sm"
                  >
                    <span>{p.name}</span>
                    <span
                      className={cn(
                        "tabular text-xs",
                        p.stock < 8
                          ? "text-primary"
                          : "text-muted-foreground",
                      )}
                    >
                      {p.stock} · ₺{formatTry(p.price)}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </main>
      <footer className="border-t border-border px-4 py-4 text-center text-xs text-muted-foreground">
        {COPYRIGHT}
      </footer>
    </div>
  );
}

function SalesView({
  sales,
  name,
  amount,
  setName,
  setAmount,
  addSale,
}: {
  sales: Sale[];
  name: string;
  amount: string;
  setName: (v: string) => void;
  setAmount: (v: string) => void;
  addSale: () => void;
}) {
  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          Satış
        </h2>
        <span className="text-xs text-muted-foreground">
          {sales.length} hareket
        </span>
      </div>
      <div className="mb-4 grid gap-2 sm:grid-cols-[1fr_8rem_auto]">
        <Input
          placeholder="Kalem"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Input
          placeholder="Tutar ₺"
          inputMode="decimal"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <Button onClick={addSale}>
          <Plus />
          İşle
        </Button>
      </div>
      <ul className="divide-y divide-border">
        {sales.map((s) => (
          <li
            key={s.id}
            className="flex items-center justify-between gap-3 py-3 text-sm"
          >
            <div>
              <p className="font-medium">{s.name}</p>
              <p className="text-xs text-muted-foreground">{s.at}</p>
            </div>
            <p className="tabular font-semibold text-good">
              +₺{formatTry(s.amount)}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}

function CriticalView({
  low,
}: {
  low: { name: string; stock: number; price: number }[];
}) {
  return (
    <>
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
        Kritik stok
      </h2>
      {low.length === 0 ? (
        <p className="text-sm text-muted-foreground">Alarm yok.</p>
      ) : (
        <ul className="divide-y divide-border">
          {low.map((p) => (
            <li key={p.name} className="flex items-center justify-between py-3 text-sm">
              <span>{p.name}</span>
              <span className="tabular text-primary">{p.stock} adet</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function CashierView({ ciro, salesCount }: { ciro: number; salesCount: number }) {
  return (
    <>
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
        Kasa
      </h2>
      <p className="font-display text-3xl font-semibold text-good">
        ₺{formatTry(ciro)}
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        {salesCount} kayıtlı hareket · örnek veri
      </p>
    </>
  );
}

function OrderView({
  low,
}: {
  low: { name: string; stock: number; price: number }[];
}) {
  return (
    <>
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
        Toptancı sipariş taslağı
      </h2>
      <p className="mb-4 text-sm text-muted-foreground">
        Çiko taslağı hazırladı. Göndermeden önce kontrol et. SpeakAndGoPanel
        bağlı değil; sipariş çıkmıyor.
      </p>
      <ul className="mb-4 divide-y divide-border">
        {low.map((p) => (
          <li key={p.name} className="flex items-center justify-between py-3 text-sm">
            <span>{p.name}</span>
            <span className="tabular">{Math.max(12 - p.stock, 4)} adet öneri</span>
          </li>
        ))}
      </ul>
      <Button
        variant="outline"
        onClick={() =>
          toast("Sipariş gönderilmedi", {
            description: "Gerçek tedarik aktarımı SpeakAndGoPanel el sıkışmasını bekler.",
          })
        }
      >
        Taslağı tut
      </Button>
    </>
  );
}

function Kpi({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: "good" | "warn" | "steel";
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <p className="text-xs uppercase tracking-widest text-muted-foreground">
        {label}
      </p>
      <p
        className={cn(
          "mt-1 truncate font-display text-xl font-semibold tabular",
          accent === "good" && "text-good",
          accent === "warn" && "text-primary",
          accent === "steel" && "text-steel",
        )}
      >
        {value}
      </p>
    </div>
  );
}

function formatTry(n: number) {
  return n.toLocaleString("tr-TR", {
    maximumFractionDigits: 0,
  });
}
