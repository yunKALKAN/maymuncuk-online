import { createServerFn } from "@tanstack/react-start";
import type { CikoActionType, CikoContext, CikoModuleId, CikoTurn } from "./contract";
import { CIKO } from "./contract";

const ACTIONS: CikoActionType[] = [
  "none",
  "open_finder",
  "open_pricing",
  "open_register",
  "open_login",
  "open_demo",
  "explain",
  "open_contact",
  "open_module",
  "query_stock",
  "query_sales",
  "query_cashier",
  "prepare_order",
];

const MODULES: CikoModuleId[] = [
  "sales",
  "critical-stock",
  "cashier",
  "orders",
  "products",
  "dashboard",
];

export const interpretCiko = createServerFn({ method: "POST" })
  .validator((input: { text: string; context: CikoContext }) => {
    const text = String(input?.text ?? "").trim().slice(0, 280);
    if (text.length < 2) throw new Error("Komut boş");
    return { text, context: input.context };
  })
  .handler(async ({ data }): Promise<CikoTurn> => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) {
      return {
        reply:
          "Şu an model kapalı. Bildiğim komutları dene: panel bul, fiyat, kayıt, kritik stok, kasa.",
        action: "none",
        sectorId: null,
        moduleId: null,
        source: "model",
      };
    }

    const ctx = data.context;
    const system =
      ctx.mode === "gateway"
        ? `Sen ${CIKO.name}, Maymuncuk.online satış/onboarding operatörüsün. ${CIKO.line}
Kullanıcı konuşur, sen anlar, işlemi açarsın. Menü aratmazsın.
Akıllı Panel Bulucu'yu KULLANARAK yönlendir. "satın alarak" deme.
Fiyat: aylık 399 TL, yıllık 319 TL (2 ay bedava), 2 işletme dahil, tavan 50 USD/ay. 99 kuruş yok.
Sosyal pay oranını kilitli ticari kural olarak söyleme; onay bekliyor de.
Aksiyonlar: open_finder, open_pricing, open_register, open_login, open_demo, explain, open_contact, none.
JSON: {"reply":"...","action":"...","sectorId":null|"market"|"restaurant"|"salon"|"hotel"|"wedding"|"health","moduleId":null}`
        : `Sen ${CIKO.name}, SpeakAndGoPanel işletme operatörüsün. İşletme: ${ctx.businessName ?? "demo"} / sektör ${ctx.sectorId ?? "market"}.
Konuşur, dinler, bağlamı anlar, ilgili modülü açar, istenirse işlemi başlatır, sonucu söylersin.
Siparişi GÖNDERDİM deme; taslak hazırla ve göster. MIOS bağlı değilse uydurma.
Kritik stok: ${(ctx.lowStock ?? []).map((p) => `${p.name} (${p.stock})`).join(", ") || "yok"}.
Ciro: ${ctx.ciro ?? 0}. Satış sayısı: ${ctx.salesCount ?? 0}.
Aksiyonlar: query_stock, query_sales, query_cashier, prepare_order, open_module, none.
moduleId: sales | critical-stock | cashier | orders | products | dashboard.
JSON: {"reply":"...","action":"...","sectorId":"...","moduleId":"..."}`;

    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-4.5",
        temperature: 0.3,
        max_tokens: 220,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: system },
          { role: "user", content: data.text },
        ],
      }),
    });

    if (!res.ok) {
      return {
        reply: "Şu an sesimi net alamadım. Komutu bir kez daha dener misin?",
        action: "none",
        sectorId: null,
        moduleId: null,
        source: "model",
      };
    }

    const body = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    let parsed: {
      reply?: string;
      action?: string;
      sectorId?: string | null;
      moduleId?: string | null;
    } = {};
    try {
      parsed = JSON.parse(body.choices?.[0]?.message?.content ?? "{}") as typeof parsed;
    } catch {
      parsed = {};
    }

    const action = ACTIONS.includes(parsed.action as CikoActionType)
      ? (parsed.action as CikoActionType)
      : "none";
    const moduleId = MODULES.includes(parsed.moduleId as CikoModuleId)
      ? (parsed.moduleId as CikoModuleId)
      : null;

    return {
      reply: String(parsed.reply || "Anladım, yine de komutu sadeleştirip dener misin?").slice(0, 400),
      action,
      sectorId: parsed.sectorId ? String(parsed.sectorId) : null,
      moduleId,
      source: "model",
    };
  });
