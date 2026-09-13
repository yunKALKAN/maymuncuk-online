import { FormEvent, useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Mic, Send, X } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  CIKO,
  GATEWAY_PROMPTS,
  PANEL_PROMPTS,
  type CikoContext,
  type CikoMode,
  type CikoTurn,
} from "@/lib/ciko/contract";
import { matchCikoIntent } from "@/lib/ciko/intents";
import { interpretCiko } from "@/lib/ciko/server";
import { cn } from "@/lib/utils";
import { useCiko } from "@/store/ciko";
import { useUi } from "@/store/ui";
import { useWorkspace } from "@/store/workspace";

type Recog = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  abort?: () => void;
  onresult: ((ev: { results: Array<{ 0: { transcript: string } }> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
};

function getRecognition(): Recog | null {
  if (typeof window === "undefined") return null;
  const Ctor =
    (window as unknown as { SpeechRecognition?: new () => Recog }).SpeechRecognition ||
    (window as unknown as { webkitSpeechRecognition?: new () => Recog }).webkitSpeechRecognition;
  return Ctor ? new Ctor() : null;
}

function speak(text: string, onDone: () => void) {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    onDone();
    return;
  }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "tr-TR";
  u.rate = 1.02;
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    onDone();
  };
  u.onend = finish;
  u.onerror = finish;
  window.setTimeout(finish, Math.min(8000, 1200 + text.length * 40));
  window.speechSynthesis.speak(u);
}

const STATUS_LABEL: Record<string, string> = {
  hazir: "Hazır",
  dinliyorum: "Dinliyorum",
  anliyor: "Anlıyorum",
  konusuyor: "Konuşuyor",
};

export function CikoOperator({
  mode,
  sectorId,
  businessName,
}: {
  mode: CikoMode;
  sectorId?: string;
  businessName?: string;
}) {
  const open = useCiko((s) => s.open);
  const setOpen = useCiko((s) => s.setOpen);
  const status = useCiko((s) => s.status);
  const setStatus = useCiko((s) => s.setStatus);
  const messages = useCiko((s) => s.messages);
  const push = useCiko((s) => s.push);
  const configure = useCiko((s) => s.configure);
  const setModule = useCiko((s) => s.setModule);
  const ciro = useCiko((s) => s.ciro);
  const salesCount = useCiko((s) => s.salesCount);
  const lowStock = useCiko((s) => s.lowStock);
  const openAuth = useUi((s) => s.openAuth);
  const setFinderSector = useUi((s) => s.setFinderSector);
  const saveWorkspace = useWorkspace((s) => s.save);
  const navigate = useNavigate();
  const [draft, setDraft] = useState("");
  const recRef = useRef<Recog | null>(null);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    configure({ mode, sectorId, businessName });
  }, [mode, sectorId, businessName, configure]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, open]);

  const context = (): CikoContext => ({
    mode,
    sectorId,
    businessName,
    ciro,
    salesCount,
    lowStock,
  });

  const runAction = (turn: CikoTurn) => {
    if (turn.sectorId) setFinderSector(turn.sectorId);
    if (turn.moduleId) setModule(turn.moduleId);
    switch (turn.action) {
      case "open_finder":
        document.getElementById("bulucu")?.scrollIntoView({ behavior: "smooth", block: "start" });
        break;
      case "open_pricing":
        document.getElementById("fiyat")?.scrollIntoView({ behavior: "smooth", block: "start" });
        break;
      case "explain":
        document.getElementById("nasil")?.scrollIntoView({ behavior: "smooth", block: "start" });
        break;
      case "open_contact":
        document.getElementById("iletisim")?.scrollIntoView({ behavior: "smooth", block: "start" });
        break;
      case "open_register":
        openAuth("register", turn.sectorId ?? undefined);
        break;
      case "open_login":
        openAuth("login");
        break;
      case "open_demo": {
        const sid = turn.sectorId ?? "market";
        saveWorkspace({
          businessName: "Örnek işletme",
          sectorId: sid,
          contact: "demo@maymuncuk.online",
        });
        void navigate({ to: "/panel" });
        break;
      }
      default:
        break;
    }
  };

  const handle = async (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    push("user", clean);
    setStatus("anliyor");
    const local = matchCikoIntent(clean, context());
    let turn = local;
    if (!turn) {
      try {
        turn = await interpretCiko({ data: { text: clean, context: context() } });
      } catch {
        turn = {
          reply: "Komutu netleştiremedim. Panel bul, fiyat, kayıt veya kritik stok dene.",
          action: "none",
          sectorId: null,
          moduleId: null,
          source: "local",
        };
      }
    }
    push("ciko", turn.reply);
    runAction(turn);
    setStatus("konusuyor");
    speak(turn.reply, () => setStatus("hazir"));
  };

  const listen = () => {
    if (status === "dinliyorum") {
      recRef.current?.stop();
      setStatus("hazir");
      return;
    }
    const rec = getRecognition();
    if (!rec) {
      push("ciko", "Bu tarayıcı sesi desteklemiyor. Yazman yeterli patron.");
      setOpen(true);
      return;
    }
    rec.lang = "tr-TR";
    rec.interimResults = false;
    rec.continuous = false;
    rec.onresult = (ev) => {
      const said = ev.results?.[0]?.[0]?.transcript ?? "";
      void handle(said);
    };
    rec.onerror = () => setStatus("hazir");
    rec.onend = () => {
      if (useCiko.getState().status === "dinliyorum") setStatus("hazir");
    };
    recRef.current = rec;
    setOpen(true);
    setStatus("dinliyorum");
    rec.start();
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = draft;
    setDraft("");
    void handle(text);
  };

  const prompts = mode === "gateway" ? GATEWAY_PROMPTS : PANEL_PROMPTS;

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open ? (
        <section className="pointer-events-auto w-[min(100vw-2rem,24rem)] rounded-xl border border-border bg-card shadow-[var(--shadow-border)]">
          <header className="flex items-start gap-3 border-b border-border p-4">
            <BrandMark size={40} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">{CIKO.name}</p>
              <p className="text-xs text-muted-foreground">{CIKO.role}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">{CIKO.line}</p>
            </div>
            <button
              type="button"
              className="grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-elevated hover:text-foreground"
              aria-label="Kapat"
              onClick={() => setOpen(false)}
            >
              <X className="size-4" />
            </button>
          </header>
          <p className="flex items-center justify-center gap-2 border-b border-border px-4 py-2 text-[11px] font-semibold uppercase tracking-widest text-primary">
            {CIKO.triad.map((step, i) => (
              <span key={step} className="flex items-center gap-2">
                {i > 0 ? <span className="text-muted-foreground">→</span> : null}
                {step}
              </span>
            ))}
          </p>
          <div ref={logRef} className="max-h-56 space-y-2 overflow-y-auto px-4 py-3">
            {messages.length === 0 ? (
              <p className="text-sm leading-relaxed text-muted-foreground">
                {mode === "gateway"
                  ? "Hangi panel gerekir, fiyat nedir, nasıl başlanır — konuşman yeterli."
                  : "Kritik stok, kasa, satış, sipariş. Konuş, ilgili ekranı açayım."}
              </p>
            ) : (
              messages.map((m) => (
                <p
                  key={m.id}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm leading-relaxed",
                    m.role === "user"
                      ? "ml-8 bg-elevated text-foreground"
                      : "mr-4 border border-border bg-surface text-foreground",
                  )}
                >
                  {m.text}
                </p>
              ))
            )}
          </div>
          <div className="flex flex-wrap gap-1.5 px-4 pb-2">
            {prompts.map((p) => (
              <button
                key={p}
                type="button"
                className="rounded-md border border-border bg-surface px-2 py-1 text-[11px] text-muted-foreground hover:border-primary/40 hover:text-foreground"
                onClick={() => void handle(p)}
              >
                {p}
              </button>
            ))}
          </div>
          <form onSubmit={onSubmit} className="flex gap-2 border-t border-border p-3">
            <Input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={
                mode === "gateway"
                  ? "Bana uygun paneli bul"
                  : "Kritik stok var mı?"
              }
              aria-label="Çiko komutu"
            />
            <Button type="submit" size="icon" aria-label="Gönder">
              <Send />
            </Button>
          </form>
        </section>
      ) : null}

      <div className="pointer-events-auto flex items-center gap-2">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 rounded-full border border-border bg-card py-2 pl-2 pr-3 shadow-[var(--shadow-border)] hover:border-primary/50"
        >
          <BrandMark size={36} />
          <span className="pr-1 text-left">
            <span className="block text-xs font-semibold leading-none">Çiko</span>
            <span className="mt-1 block text-[10px] text-muted-foreground">
              {STATUS_LABEL[status]}
            </span>
          </span>
        </button>
        <Button
          size="icon"
          variant={status === "dinliyorum" ? "default" : "outline"}
          aria-label={status === "dinliyorum" ? "Dinlemeyi durdur" : "Konuş"}
          onClick={listen}
        >
          <Mic />
        </Button>
      </div>
    </div>
  );
}
