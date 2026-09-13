import { FormEvent, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { SocialButtons } from "@/components/auth/social-buttons";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth/client";
import { isEmail } from "@/lib/integration";
import { createMyBusiness } from "@/lib/server/business";
import { getSector, SECTORS } from "@/lib/sectors";
import { cn } from "@/lib/utils";
import { useUi } from "@/store/ui";
import { useWorkspace } from "@/store/workspace";

export function LandingDialogs() {
  return (
    <>
      <AuthDialog />
      <DemoDialog />
      <ManifestoDialog />
    </>
  );
}

function AuthDialog() {
  const mode = useUi((s) => s.authMode);
  const close = useUi((s) => s.closeAuth);
  const openAuth = useUi((s) => s.openAuth);

  return (
    <Dialog open={mode !== null} onOpenChange={(o) => !o && close()}>
      <DialogContent>
        {mode === "login" ? (
          <LoginForm onSwitch={() => openAuth("register")} onClose={close} />
        ) : (
          <RegisterForm onSwitch={() => openAuth("login")} onClose={close} />
        )}
      </DialogContent>
    </Dialog>
  );
}

function RegisterForm({
  onSwitch,
  onClose,
}: {
  onSwitch: () => void;
  onClose: () => void;
}) {
  const navigate = useNavigate();
  const sectorId = useUi((s) => s.registerSectorId);
  const setRegisterSector = useUi((s) => s.setRegisterSector);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const data = new FormData(e.currentTarget);
    const businessName = String(data.get("business") || "").trim();
    const contact = String(data.get("contact") || "").trim();
    const password = String(data.get("password") || "");
    const sector = String(data.get("sector") || sectorId);
    if (!isEmail(contact)) {
      setError("Hesap için geçerli bir e-posta gerekli.");
      return;
    }
    if (password.length < 8) {
      setError("Parola en az 8 karakter olmalı.");
      return;
    }
    setBusy(true);
    const { error: signError } = await authClient.signUp.email({
      email: contact,
      password,
      name: businessName,
    });
    if (signError) {
      setBusy(false);
      setError(signError.message || "Kayıt tamamlanamadı.");
      return;
    }
    try {
      await createMyBusiness({
        data: { name: businessName, sectorId: sector, contact },
      });
    } catch (err) {
      setBusy(false);
      setError(err instanceof Error ? err.message : "İşletme kaydı yazılamadı.");
      return;
    }
    setBusy(false);
    onClose();
    navigate({ to: "/isletme" });
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle>30 gün ücretsiz deneyin</DialogTitle>
        <DialogDescription>
          Kart istenmez. Google, X veya e-posta ile başlayın.
        </DialogDescription>
      </DialogHeader>
      <SocialButtons onError={(m) => setError(m || null)} />
      {error ? (
        <p className="text-sm text-bad" role="alert">
          {error}
        </p>
      ) : null}
      <p className="text-center text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
        veya e-posta ile
      </p>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <Label htmlFor="business">İşletme adı</Label>
          <Input
            id="business"
            name="business"
            required
            placeholder="Güneş Market"
          />
        </div>
        <div>
          <Label htmlFor="sector">Sektör</Label>
          <select
            id="sector"
            name="sector"
            value={sectorId}
            onChange={(e) => setRegisterSector(e.target.value)}
            className="flex h-11 w-full rounded-sm border border-border bg-elevated px-3 text-sm"
          >
            {SECTORS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor="reg-contact">E-posta</Label>
          <Input
            id="reg-contact"
            name="contact"
            type="email"
            required
            placeholder="ornek@isletme.com"
          />
        </div>
        <div>
          <Label htmlFor="reg-pass">Parola</Label>
          <Input
            id="reg-pass"
            name="password"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
          />
        </div>
        {error ? (
          <p className="text-sm text-bad" role="alert">
            {error}
          </p>
        ) : null}
        <Button type="submit" className="w-full" disabled={busy}>
          {busy ? "Hesap oluşturuluyor…" : "Hesabı oluştur"}
        </Button>
      </form>
      <p className="text-center text-xs text-muted-foreground">
        Zaten alanın var mı?{" "}
        <button type="button" className="text-primary" onClick={onSwitch}>
          Giriş yap
        </button>
      </p>
    </>
  );
}

function LoginForm({
  onSwitch,
  onClose,
}: {
  onSwitch: () => void;
  onClose: () => void;
}) {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const data = new FormData(e.currentTarget);
    const email = String(data.get("login-id") || "").trim();
    const password = String(data.get("login-pass") || "");
    if (!isEmail(email)) {
      setError("Geçerli bir e-posta girin.");
      return;
    }
    setBusy(true);
    const { error: authError } = await authClient.signIn.email({
      email,
      password,
    });
    setBusy(false);
    if (authError) {
      setError(
        authError.message === "Invalid email or password"
          ? "E-posta veya parola hatalı."
          : authError.message || "Giriş başarısız. Bilgileri kontrol edin.",
      );
      return;
    }
    onClose();
    navigate({ to: "/isletme" });
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle>Maymuncuk girişi</DialogTitle>
        <DialogDescription>
          Google, X veya e-posta. Kendi işletme kaydınıza bağlanırsınız.
        </DialogDescription>
      </DialogHeader>
      <SocialButtons onError={(m) => setError(m || null)} />
      {error ? (
        <p className="text-sm text-bad" role="alert">
          {error}
        </p>
      ) : null}
      <p className="text-center text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
        veya e-posta ile
      </p>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <Label htmlFor="login-id">E-posta</Label>
          <Input
            id="login-id"
            name="login-id"
            type="email"
            required
            placeholder="yonetici@isletme.com"
          />
        </div>
        <div>
          <Label htmlFor="login-pass">Parola</Label>
          <Input
            id="login-pass"
            name="login-pass"
            type="password"
            required
            minLength={8}
            autoComplete="current-password"
          />
        </div>
        {error ? (
          <p className="text-sm text-bad" role="alert">
            {error}
          </p>
        ) : null}
        <Button type="submit" className="w-full" disabled={busy}>
          {busy ? "Kontrol ediliyor…" : "Giriş yap"}
        </Button>
      </form>
      <p className="text-center text-xs text-muted-foreground">
        Hesabın yok mu?{" "}
        <button type="button" className="text-primary" onClick={onSwitch}>
          Ücretsiz başla
        </button>
      </p>
    </>
  );
}

function DemoDialog() {
  const id = useUi((s) => s.demoSectorId);
  const close = useUi((s) => s.closeDemo);
  const openAuth = useUi((s) => s.openAuth);
  const save = useWorkspace((s) => s.save);
  const navigate = useNavigate();
  const sector = id ? getSector(id) : null;

  return (
    <Dialog open={id !== null} onOpenChange={(o) => !o && close()}>
      <DialogContent className="max-w-2xl">
        {sector ? (
          <>
            <DialogHeader>
              <DialogTitle>{sector.shortName} paneli</DialogTitle>
              <DialogDescription>
                {sector.demo.subtitle} · örnek veri, canlı işletme değil
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <Stat label={sector.demo.ciroLabel} value={`₺${sector.demo.ciro}`} good />
              <Stat label={sector.demo.volumeLabel} value={sector.demo.volume} />
              <Stat label={sector.demo.alertLabel} value={sector.demo.alert} warn />
            </div>
            <p className="rounded-md border border-border bg-surface px-3 py-2 text-sm text-muted-foreground">
              {sector.demo.aiNote}
            </p>
            <div className="rounded-md border border-border bg-surface p-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Örnek hareketler
              </p>
              <ul className="space-y-2">
                {sector.demo.activities.map((a) => (
                  <li
                    key={a.title}
                    className="flex items-start justify-between gap-3 text-sm"
                  >
                    <span className="flex items-start gap-2">
                      <span
                        className={cn(
                          "mt-1.5 size-1.5 shrink-0 rounded-full",
                          a.tone === "good"
                            ? "bg-good"
                            : a.tone === "warn"
                              ? "bg-primary"
                              : "bg-steel",
                        )}
                      />
                      {a.title}
                    </span>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {a.meta}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button
                variant="outline"
                className="sm:flex-1"
                onClick={() => {
                  if (!sector) return;
                  save({
                    businessName: `${sector.shortName} örnek`,
                    sectorId: sector.id,
                    contact: "demo@maymuncuk.online",
                  });
                  close();
                  void navigate({ to: "/panel" });
                }}
              >
                Örnek paneli dene
              </Button>
              <Button
                className="sm:flex-1"
                onClick={() => {
                  close();
                  openAuth("register", sector.id);
                }}
              >
                Bu paneli seç
              </Button>
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

function Stat({
  label,
  value,
  good,
  warn,
}: {
  label: string;
  value: string;
  good?: boolean;
  warn?: boolean;
}) {
  return (
    <div className="rounded-md border border-border bg-surface p-3">
      <p className="text-xs uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <p
        className={cn(
          "mt-1 text-sm font-semibold leading-snug",
          good && "text-good",
          warn && "text-primary",
        )}
      >
        {value}
      </p>
    </div>
  );
}

function ManifestoDialog() {
  const open = useUi((s) => s.manifestoOpen);
  const set = useUi((s) => s.setManifesto);

  return (
    <Dialog open={open} onOpenChange={set}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Etik yapay zekâ manifestosu</DialogTitle>
          <DialogDescription>İnsan merkezli teknoloji taahhüdü</DialogDescription>
        </DialogHeader>
        <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            <strong className="text-foreground">1. İnsan odaklılık.</strong>{" "}
            Yapay zekâ esnafı işinden etmek için değil, emeğini sadeleştirmek
            için vardır.
          </p>
          <p>
            <strong className="text-foreground">2. Açık fon.</strong> Sosyal
            pay bir hedeftir; kesin oran şirket onayı sonrası production’a
            işlenir. Bu bir hukuki vakıf iddiası veya kilitlenmiş yüzde
            değildir.
          </p>
          <p>
            <strong className="text-foreground">3. Veri egemenliği.</strong>{" "}
            Müşteri ve işletme verisi size aittir. Satılmaz, üçüncü tarafa
            pazarlanmaz.
          </p>
        </div>
        <Button variant="outline" onClick={() => set(false)}>
          Kapat
        </Button>
      </DialogContent>
    </Dialog>
  );
}
