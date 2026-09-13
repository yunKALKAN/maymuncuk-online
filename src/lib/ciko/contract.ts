/**
 * Çiko — one operator, two modes.
 *
 * Maymuncuk.online  = gateway (sales / onboarding)
 * SpeakAndGoPanel   = panel   (tenant operations)
 *
 * Same character, same action vocabulary. Panels implement `open_module`
 * and data queries; they do not bolt on a separate chatbot.
 */

export type CikoMode = "gateway" | "panel";

export type CikoActionType =
  | "none"
  | "open_finder"
  | "open_pricing"
  | "open_register"
  | "open_login"
  | "open_demo"
  | "explain"
  | "open_contact"
  | "open_module"
  | "query_stock"
  | "query_sales"
  | "query_cashier"
  | "prepare_order";

export type CikoModuleId =
  | "sales"
  | "critical-stock"
  | "cashier"
  | "orders"
  | "products"
  | "dashboard";

export type CikoTurn = {
  reply: string;
  action: CikoActionType;
  sectorId: string | null;
  moduleId: CikoModuleId | null;
  source: "local" | "model";
};

export type CikoContext = {
  mode: CikoMode;
  sectorId?: string;
  businessName?: string;
  ciro?: number;
  salesCount?: number;
  lowStock?: { name: string; stock: number }[];
};

export const CIKO = {
  name: "Çiko",
  role: "Operatör Maymuncuk",
  line: "Maymuncuk, işletmenin konuşarak kullanabildiği işletim sistemi.",
  triad: ["Konuş", "Anla", "İşlemi aç"] as const,
} as const;

export const GATEWAY_PROMPTS = [
  "Bana uygun paneli bul",
  "Fiyat nedir?",
  "30 gün ücretsiz başla",
  "Sistemi anlat",
] as const;

export const PANEL_PROMPTS = [
  "Kritik stok var mı?",
  "Kasayı göster",
  "Son satışları göster",
  "Toptancı siparişini hazırla",
] as const;
