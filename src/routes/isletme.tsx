import { FormEvent, useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CikoOperator } from "@/components/ciko/operator";
import { BrandMark, Wordmark } from "@/components/brand-mark";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RedirectToSignIn, UserButton } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { getPanelContract, SECTOR_KEYS } from "@/lib/panels/contracts";
import { SECTORS } from "@/lib/sectors";
import {
  createMyBusiness,
  getMyBusiness,
  type BusinessRecord,
} from "@/lib/server/business";
import { COPYRIGHT } from "@/lib/brand";
import { PRODUCT_HOSTS } from "@/lib/integration";

export const Route = createFileRoute("/isletme")({ component: IsletmePage });

function IsletmePage() {
  const { user, isPending } = useCurrentUserState();
  const [business, setBusiness] = useState<BusinessRecord | null | undefined>(
    undefined,
  );
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    if (isPending || !user) return;
    let cancelled = false;
    getMyBusiness()
      .then((row) => {
        if (!cancelled) setBusiness(row);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setBusiness(null);
          setLoadError(err instanceof Error ? err.message : "İşletme okunamadı");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [isPending, user]);

  if (isPending) {
    return (
      <main className="grid min-h-dvh place-items-center bg-background">
        <div className="h-24 w-80 animate-pulse rounded-xl bg-elevated" />
      </main>
    );
  }
  if (!user) return <RedirectToSignIn to="/login" />;

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between gap-3 px-4">
          <Link to="/" className="flex items-center gap-2">
            <BrandMark size={36} />
            <span className="text-sm font-extrabold">
              <Wordmark />
            </span>
          </Link>
          <UserButton />
        </div>
      </header>
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-10">
        {loadError ? (
          <p className="text-sm text-bad" role="alert">
            {loadError}
          </p>
        ) : null}
        {business === undefined ? (
          <div className="h-40 animate-pulse rounded-xl bg-elevated" />
        ) : business ? (
          <TenantCard business={business} />
        ) : (
          <CompleteOnboarding
            email={user.primaryEmail}
            onCreated={setBusiness}
          />
        )}
      </main>
      <footer className="border-t border-border px-4 py-4 text-center text-xs text-muted-foreground">
        {COPYRIGHT}
      </footer>
      <CikoOperator mode="gateway" />
    </div>
  );
}

function CompleteOnboarding({
  email,
  onCreated,
}: {
  email: string | null;
  onCreated: (row: BusinessRecord) => void;
}) {
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const data = new FormData(e.currentTarget);
    const name = String(data.get("business") || "").trim();
    const sectorId = String(data.get("sector") || "");
    setBusy(true);
    try {
      const row = await createMyBusiness({
        data: { name, sectorId, contact: email ?? undefined },
      });
      onCreated(row);
    } catch (err) {
      setError(err instanceof Error ? err.message : "İşletme oluşturulamadı");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="rounded-xl border border-border bg-card p-6">
      <h1 className="text-2xl font-extrabold">İşletmeni tanımla</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Hesap açıldı. Sektör seçilmeden SpeakAndGoPanel tarafında çalışma alanı
        açılamaz.
      </p>
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <div>
          <Label htmlFor="ob-business">İşletme adı</Label>
          <Input id="ob-business" name="business" required minLength={2} />
        </div>
        <div>
          <Label htmlFor="ob-sector">Sektör</Label>
          <select
            id="ob-sector"
            name="sector"
            defaultValue="market"
            className="flex h-11 w-full rounded-sm border border-border bg-elevated px-3 text-sm"
          >
            {SECTORS.filter((s) =>
              (SECTOR_KEYS as readonly string[]).includes(s.id),
            ).map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        {error ? (
          <p className="text-sm text-bad" role="alert">
            {error}
          </p>
        ) : null}
        <Button type="submit" disabled={busy}>
          {busy ? "Kaydediliyor…" : "İşletmeyi kaydet"}
        </Button>
      </form>
    </section>
  );
}

function TenantCard({ business }: { business: BusinessRecord }) {
  const contract = getPanelContract(business.sectorId);
  const trialLeft = Math.max(
    0,
    Math.ceil(
      (new Date(business.trialEndsAt).getTime() - Date.now()) /
        (24 * 60 * 60 * 1000),
    ),
  );

  return (
    <section className="space-y-5">
      <div>
        <Badge variant="brass">Kendi işletmen</Badge>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight">
          {business.name}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {contract.name} · tenant {business.id.slice(0, 8)}
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Deneme" value={`${trialLeft} gün`} />
        <Stat label="Panel anahtarı" value={business.panelKey} />
        <Stat
          label="Çalışma alanı"
          value={PRODUCT_HOSTS.panel}
        />
      </div>
      <div className="rounded-xl border border-border bg-card p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-primary">
          {business.panelKey === "market"
            ? "Market referans şablonu"
            : "Sektör modül sözleşmesi"}
        </p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {contract.modules.map((m) => (
            <li key={m.id} className="flex items-center gap-2 text-sm">
              <span className="size-1.5 rounded-full bg-steel" />
              {m.label}
            </li>
          ))}
        </ul>
      </div>
      {business.panelHandoffConfigured ? (
        <p className="text-sm text-good">
          Panel aktarımı yapılandırıldı. Operatör el sıkışması bekleniyor.
        </p>
      ) : (
        <div className="rounded-lg border border-border bg-surface p-4 text-sm leading-relaxed text-muted-foreground">
          Hesabın ve işletmen bu kapıda kayıtlı. Gerçek çalışma alanı{" "}
          <strong className="text-foreground">{PRODUCT_HOSTS.panel}</strong>{" "}
          üzerinde açılır. Panel el sıkışması henüz bağlı değil; sahte bir
          yönlendirme yapılmıyor.
        </div>
      )}
      <Button asChild variant="outline">
        <Link to="/">Maymuncuk’a dön</Link>
      </Button>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-3">
      <p className="text-xs uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 text-sm font-semibold">{value}</p>
    </div>
  );
}
