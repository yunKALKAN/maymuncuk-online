import { FormEvent, useEffect, useState } from "react";
import { createFileRoute, Link, Navigate } from "@tanstack/react-router";
import { SocialButtons } from "@/components/auth/social-buttons";
import { BrandMark, Wordmark } from "@/components/brand-mark";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient, authEnabled } from "@/lib/auth/client";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { isEmail } from "@/lib/integration";
import { COPYRIGHT } from "@/lib/brand";

export const Route = createFileRoute("/login")({ component: Login });

function Login() {
  const { user, isPending } = useCurrentUserState();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("error_description") || params.get("error");
    if (raw) setError(raw);
  }, []);

  if (isPending) {
    return (
      <main className="grid min-h-dvh place-items-center bg-background">
        <div className="h-10 w-40 animate-pulse rounded-md bg-elevated" />
      </main>
    );
  }
  if (user) return <Navigate to="/isletme" />;

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") || "").trim();
    const password = String(data.get("password") || "");
    if (!isEmail(email)) {
      setError("Geçerli bir e-posta girin.");
      return;
    }
    if (password.length < 8) {
      setError("Parola en az 8 karakter olmalı.");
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
    window.location.href = "/isletme";
  };

  return (
    <main className="grid min-h-dvh place-items-center bg-background px-4">
      <div className="w-full max-w-sm space-y-5 rounded-xl border border-border bg-card p-6">
        <div className="flex items-center gap-3">
          <BrandMark size={40} />
          <div>
            <p className="text-lg font-extrabold leading-none">
              <Wordmark />
            </p>
            <p className="mt-1 text-xs text-muted-foreground">İşletme girişi</p>
          </div>
        </div>
        {authEnabled ? (
          <>
            <SocialButtons onError={(m) => setError(m || null)} />
            {error ? (
              <p className="text-sm text-bad" role="alert">
                {error}
              </p>
            ) : null}
            <p className="text-center text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              veya e-posta ile
            </p>
            <form onSubmit={onSubmit} className="space-y-3">
              <div>
                <Label htmlFor="email">E-posta</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="yonetici@isletme.com"
                />
              </div>
              <div>
                <Label htmlFor="password">Parola</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  minLength={8}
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
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            Kimlik doğrulama bu ortamda kapalı.
          </p>
        )}
        <p className="text-center text-xs text-muted-foreground">
          Hesabın yok mu?{" "}
          <Link to="/" className="text-primary">
            30 gün ücretsiz başla
          </Link>
        </p>
        <p className="text-center text-xs text-muted-foreground">{COPYRIGHT}</p>
      </div>
    </main>
  );
}
