import { useState } from "react";
import { Button } from "@/components/ui/button";
import { authClient, signIn } from "@/lib/auth/client";

function inBrokerPreview(): boolean {
  if (typeof window === "undefined") return false;
  const host = window.location.hostname;
  return host.endsWith(".grok-sandbox.com") || host === "grok-sandbox.com";
}

function inIframe(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

type SocialKind = "google" | "twitter";

const BUTTONS: { kind: SocialKind; providerId: string; label: string }[] = [
  { kind: "google", providerId: "grok-google", label: "Google ile devam et" },
  { kind: "twitter", providerId: "grok-x", label: "X ile devam et" },
];

async function startSocial(
  kind: SocialKind,
  providerId: string,
  callbackURL: string,
): Promise<void> {
  if (inBrokerPreview() || inIframe()) {
    await signIn(providerId, {
      callbackURL,
      errorCallbackURL: "/login",
    });
    return;
  }
  const { data, error } = await authClient.signIn.social({
    provider: kind,
    callbackURL,
    errorCallbackURL: "/login",
  });
  if (error) {
    const message = error.message ?? "";
    if (/not found|disabled|configured/i.test(message)) {
      throw new Error(
        "Google/X bu sunucuda henüz tanımlı değil. E-posta ile devam edin veya OAuth anahtarlarını ekleyin.",
      );
    }
    throw new Error(message || "Sosyal giriş tamamlanamadı.");
  }
  if (data?.url) window.location.href = data.url;
}

export function SocialButtons({
  callbackURL = "/isletme",
  onError,
}: {
  callbackURL?: string;
  onError: (message: string) => void;
}) {
  const [busy, setBusy] = useState<SocialKind | null>(null);

  return (
    <div className="grid gap-2">
      {BUTTONS.map((btn) => (
        <Button
          key={btn.kind}
          type="button"
          variant="outline"
          className="w-full"
          disabled={busy !== null}
          onClick={() => {
            setBusy(btn.kind);
            onError("");
            void startSocial(btn.kind, btn.providerId, callbackURL)
              .catch((err: unknown) => {
                const raw =
                  err instanceof Error ? err.message : "Sosyal giriş tamamlanamadı.";
                const message = /pop-up|popup|blocked/i.test(raw)
                  ? "Açılır pencere engellendi. Tarayıcıda pop-up izni verip tekrar deneyin."
                  : raw;
                onError(message);
                setBusy(null);
              });
          }}
        >
          {btn.kind === "google" ? <GoogleMark /> : <XMark />}
          {busy === btn.kind ? "Yönlendiriliyor…" : btn.label}
        </Button>
      ))}
    </div>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 10.2v3.6h5.1c-.2 1.2-.9 2.2-1.9 2.9l3.1 2.4c1.8-1.7 2.8-4.1 2.8-7 0-.7-.1-1.3-.2-1.9H12z"
      />
      <path
        fill="#34A853"
        d="M6.6 14.3 5.5 15.1l-3.8 3c2.4 4.8 7.4 8 13.3 8 4 0 7.3-1.3 9.7-3.6l-3.1-2.4c-1.3.9-3 1.5-6.6 1.5-5.1 0-9.4-3.4-11-8.1z"
      />
      <path
        fill="#FBBC05"
        d="M2.7 6.9C1.7 8.8 1.1 10.8 1.1 13s.6 4.2 1.6 6.1l4.9-3.8c-.5-1.4-.8-2.8-.8-4.3s.3-2.9.8-4.3z"
      />
      <path
        fill="#4285F4"
        d="M12 4.8c2.2 0 4.1.8 5.6 2.1l2.8-2.8C18.3 1.8 15.5.5 12 .5 6.1.5 1.1 3.7-.3 8.5l4.9 3.8C6.2 7.6 8.9 4.8 12 4.8z"
      />
    </svg>
  );
}

function XMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
      <path d="M18.2 2H21l-6.6 7.5L22 22h-6.8l-4.7-6.2L5.2 22H2.4l7-8L2 2h7l4.3 5.8L18.2 2zm-1.2 18h1.9L7.1 3.9H5.1L17 20z" />
    </svg>
  );
}
