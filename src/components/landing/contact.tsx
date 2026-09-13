import { FormEvent, useState } from "react";
import { Globe, Mail } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitLead } from "@/lib/server/leads";

export function Contact() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const contact = String(data.get("contact") || "").trim();
    const note = String(data.get("note") || "").trim();
    setBusy(true);
    try {
      await submitLead({ data: { name, contact, note } });
      form.reset();
      toast.success("Mesaj kaydedildi", {
        description: "İletişim kaydı sisteme yazıldı.",
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Gönderilemedi";
      setError(message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="iletisim" className="scroll-mt-20 mx-auto max-w-6xl px-4 pb-20 sm:px-6">
      <div className="grid gap-10 rounded-xl border border-border bg-card p-6 sm:p-10 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Bize yazın
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight">
            İşletmeyi birlikte netleştirelim
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Zincir entegrasyonu, özel sektör veya sade bir soru.
          </p>
          <div className="mt-6 space-y-3 text-sm">
            <p className="flex items-center gap-3">
              <span className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-elevated">
                <Mail className="size-4 text-primary" />
              </span>
              destek@maymuncuk.online
            </p>
            <p className="flex items-center gap-3">
              <span className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-elevated">
                <Globe className="size-4 text-primary" />
              </span>
              Speak and Go Ltd. · Türkiye
            </p>
          </div>
        </div>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Ad Soyad</Label>
            <Input id="name" name="name" required placeholder="Örn. Ahmet Yılmaz" />
          </div>
          <div>
            <Label htmlFor="contact">E-posta veya telefon</Label>
            <Input
              id="contact"
              name="contact"
              required
              placeholder="iletisim@isletmeniz.com"
            />
          </div>
          <div>
            <Label htmlFor="note">Sektör ve not</Label>
            <Textarea
              id="note"
              name="note"
              required
              placeholder="Hangi iştesiniz, hangi tıkanıklık var?"
            />
          </div>
          {error ? (
            <p className="text-sm text-bad" role="alert">
              {error}
            </p>
          ) : null}
          <Button type="submit" className="w-full" disabled={busy}>
            {busy ? "Gönderiliyor…" : "Mesajı ilet"}
          </Button>
        </form>
      </div>
    </section>
  );
}
