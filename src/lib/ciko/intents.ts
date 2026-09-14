import type { CikoContext, CikoTurn } from "./contract";

function norm(raw: string) {
  return raw
    .toLocaleLowerCase("tr-TR")
    .replace(/[?.!,;:'"“”]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const SECTORS: { id: string; keys: string[] }[] = [
  { id: "market", keys: ["market", "perakende", "bakkal", "süpermarket"] },
  { id: "restaurant", keys: ["restoran", "kafe", "lokanta", "cafe"] },
  { id: "salon", keys: ["kuaför", "kuafor", "güzellik", "salon", "berber"] },
  { id: "hotel", keys: ["otel", "konaklama", "pansiyon"] },
  { id: "wedding", keys: ["düğün", "dugun", "organizasyon", "davet"] },
  { id: "health", keys: ["sağlık", "saglik", "klinik", "hastane", "doktor"] },
];

function sectorOf(t: string): string | null {
  for (const s of SECTORS) {
    if (s.keys.some((k) => t.includes(k))) return s.id;
  }
  return null;
}

function hit(t: string, keys: string[]) {
  return keys.some((k) => t.includes(k));
}

export function matchCikoIntent(text: string, ctx: CikoContext): CikoTurn | null {
  const t = norm(text);
  if (t.length < 2) return null;
  const sectorId = sectorOf(t);

  if (hit(t, ["etik", "sosyal pay", "sosyal fon", "yüzde 5", "%5"])) {
    return {
      reply:
        "Sosyal pay bir hedef. Kesin oran şirket onayı sonrası production'a işlenir; ben onu kilitli bir kural gibi söylemem.",
      action: "none",
      sectorId: null,
      moduleId: null,
      source: "local",
    };
  }

  if (ctx.mode === "gateway") {
    if (hit(t, ["giriş", "giris", "login", "oturum"])) {
      return {
        reply: "Giriş ekranını açıyorum patron. Kendi işletme kaydına bağlanırsın.",
        action: "open_login",
        sectorId: null,
        moduleId: null,
        source: "local",
      };
    }
    if (hit(t, ["kayıt", "kayit", "ücretsiz", "ucretsiz", "30 gün", "30 gun", "başla", "basla", "deneme"])) {
      return {
        reply: "Kayıt ekranını açıyorum. 399 TL/ay, 2 işletme dahil, 50 USD tavan.",
        action: "open_register",
        sectorId,
        moduleId: null,
        source: "local",
      };
    }
    if (hit(t, ["fiyat", "ücret", "ucret", "ne kadar", "kaç para", "kac para", "abonelik"])) {
      return {
        reply:
          "Fiyat bölümüne götürüyorum. Aylık 399 TL, yıllık 319 TL, 2 işletme dahil, tavan 50 USD.",
        action: "open_pricing",
        sectorId: null,
        moduleId: null,
        source: "local",
      };
    }
    if (hit(t, ["anlat", "nasıl çalış", "nasil calis", "sistem", "nedir", "ne işe", "ne ise"])) {
      return {
        reply:
          "Maymuncuk, işletmenin konuşarak kullanabildiği işletim sistemi. Sen konuşursun, ben anlarım, ilgili paneli açarım. Akıllı Panel Bulucu'yu kullanarak sektörünü seçebilirsin.",
        action: "explain",
        sectorId: null,
        moduleId: null,
        source: "local",
      };
    }
    if (hit(t, ["iletişim", "iletisim", "yaz", "destek", "ulaş"])) {
      return {
        reply: "İletişim formuna alıyorum.",
        action: "open_contact",
        sectorId: null,
        moduleId: null,
        source: "local",
      };
    }
    if (hit(t, ["demo", "örnek", "ornek", "göster", "goster", "dene"])) {
      return {
        reply: "Örnek paneli açıyorum. Rakamlar demodu; gerçek çalışma alanı SpeakAndGoPanel'de.",
        action: "open_demo",
        sectorId: sectorId ?? "market",
        moduleId: null,
        source: "local",
      };
    }
    if (
      hit(t, [
        "panel",
        "uygun",
        "bulucu",
        "sektör",
        "sektor",
        "hangi",
        "öner",
        "oner",
        "seç",
        "sec",
      ]) ||
      sectorId
    ) {
      return {
        reply: sectorId
          ? `Akıllı Panel Bulucu'yu kullanarak ${sectorId === "market" ? "Market / Perakende" : "seçtiğin sektör"} panelini açıyorum.`
          : "Akıllı Panel Bulucu'yu kullanarak sana uygun paneli gösteriyorum. Sektörünü söylemen yeterli.",
        action: "open_finder",
        sectorId,
        moduleId: null,
        source: "local",
      };
    }
    return null;
  }

  const low = ctx.lowStock ?? [];
  const names = low.map((p) => p.name).join(", ");

  if (hit(t, ["kritik", "stok", "alarm", "eksik", "bitmiş", "bitmis"])) {
    const n = low.length;
    const reply =
      n === 0
        ? "Kritik stok görünmüyor patron. Yine de ekranı açıyorum, sen kontrol et."
        : `Var patron. ${n} ürün alarmda${names ? `: ${names}` : ""}. Kritik stok ekranını açıyorum.`;
    return {
      reply,
      action: "query_stock",
      sectorId: ctx.sectorId ?? null,
      moduleId: "critical-stock",
      source: "local",
    };
  }
  if (hit(t, ["kasa", "ciro", "z rapor", "z-rapor"])) {
    const ciro = ctx.ciro ?? 0;
    return {
      reply: `Kasayı açıyorum. Bugünkü ciro ${ciro.toLocaleString("tr-TR")} lira.`,
      action: "query_cashier",
      sectorId: ctx.sectorId ?? null,
      moduleId: "cashier",
      source: "local",
    };
  }
  if (hit(t, ["satış", "satis", "hareket", "son satış", "bugün ne"])) {
    return {
      reply: `Son satışları açıyorum. Kayıtlı ${ctx.salesCount ?? 0} hareket var.`,
      action: "query_sales",
      sectorId: ctx.sectorId ?? null,
      moduleId: "sales",
      source: "local",
    };
  }
  if (hit(t, ["toptancı", "toptanci", "sipariş", "siparis", "tedarik", "hazırla", "hazirla"])) {
    return {
      reply:
        low.length > 0
          ? `Hazırlıyorum şefim. ${low.length} kalemlik taslağı oluşturdum, göndermeden önce sana göstereceğim.`
          : "Kritik kalem yok ama sipariş taslağını yine de açıyorum. Göndermiyorum.",
      action: "prepare_order",
      sectorId: ctx.sectorId ?? null,
      moduleId: "orders",
      source: "local",
    };
  }
  if (hit(t, ["ürün ekle", "urun ekle", "yeni ürün", "yeni urun"])) {
    return {
      reply: "Satış ekranını açıyorum. Kalemi oradan işleyebilirsin.",
      action: "open_module",
      sectorId: ctx.sectorId ?? null,
      moduleId: "sales",
      source: "local",
    };
  }
  if (hit(t, ["mios", "öneri", "oneri", "ne öner"])) {
    return {
      reply:
        "MIOS bu kapıda bağlı değil. Demo notu: düşük stoklu kalemler için yarın teslim penceresini öne almak mantıklı.",
      action: "none",
      sectorId: ctx.sectorId ?? null,
      moduleId: null,
      source: "local",
    };
  }
  if (hit(t, ["randevu", "müşteri", "musteri", "rapor"])) {
    return {
      reply:
        "Bu komut gerçek SpeakAndGoPanel çalışma alanında açılır. Burada örnek önizleme var; ilgili modül sözleşmesi hazır.",
      action: "none",
      sectorId: ctx.sectorId ?? null,
      moduleId: null,
      source: "local",
    };
  }
  return null;
}
