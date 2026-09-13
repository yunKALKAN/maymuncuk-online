/** SpeakAndGoPanel module contracts. Keys match Maymuncuk sector ids. */

export const SECTOR_KEYS = [
  "market",
  "restaurant",
  "salon",
  "hotel",
  "wedding",
  "health",
] as const;

export type SectorKey = (typeof SECTOR_KEYS)[number];

export type PanelModule = {
  id: string;
  label: string;
  reference?: boolean;
};

export type PanelContract = {
  key: SectorKey;
  name: string;
  host: "speakandgopanel.info";
  modules: PanelModule[];
};

export const PANEL_HOST = "speakandgopanel.info";

export const PANEL_CONTRACTS: Record<SectorKey, PanelContract> = {
  market: {
    key: "market",
    name: "Market / Perakende",
    host: PANEL_HOST,
    modules: [
      { id: "dashboard", label: "Dashboard", reference: true },
      { id: "sales", label: "Satış", reference: true },
      { id: "products", label: "Ürünler", reference: true },
      { id: "stock", label: "Stok", reference: true },
      { id: "critical-stock", label: "Kritik stok", reference: true },
      { id: "suppliers", label: "Tedarikçiler", reference: true },
      { id: "orders", label: "Siparişler", reference: true },
      { id: "customers", label: "Müşteriler", reference: true },
      { id: "cashier", label: "Kasa", reference: true },
      { id: "reports", label: "Raporlar", reference: true },
      { id: "ai", label: "Çiko operatör", reference: true },
      { id: "settings", label: "Ayarlar", reference: true },
    ],
  },
  restaurant: {
    key: "restaurant",
    name: "Restoran / Kafe",
    host: PANEL_HOST,
    modules: [
      { id: "dashboard", label: "Dashboard" },
      { id: "tables", label: "Masalar" },
      { id: "orders", label: "Siparişler" },
      { id: "checks", label: "Adisyon" },
      { id: "qr-menu", label: "QR Menü" },
      { id: "kds", label: "Mutfak / KDS" },
      { id: "reservations", label: "Rezervasyon" },
      { id: "staff", label: "Garsonlar" },
      { id: "stock", label: "Stok" },
      { id: "cashier", label: "Kasa" },
      { id: "reports", label: "Raporlar" },
      { id: "ai", label: "Çiko operatör" },
      { id: "settings", label: "Ayarlar" },
    ],
  },
  salon: {
    key: "salon",
    name: "Kuaför / Güzellik",
    host: PANEL_HOST,
    modules: [
      { id: "dashboard", label: "Dashboard" },
      { id: "appointments", label: "Randevular" },
      { id: "customers", label: "Müşteriler" },
      { id: "staff", label: "Personel" },
      { id: "services", label: "Hizmetler" },
      { id: "calendar", label: "Takvim" },
      { id: "products", label: "Ürünler" },
      { id: "commission", label: "Primler" },
      { id: "payments", label: "Ödemeler" },
      { id: "reports", label: "Raporlar" },
      { id: "ai", label: "Çiko operatör" },
      { id: "settings", label: "Ayarlar" },
    ],
  },
  hotel: {
    key: "hotel",
    name: "Otel / Konaklama",
    host: PANEL_HOST,
    modules: [
      { id: "dashboard", label: "Dashboard" },
      { id: "reservations", label: "Rezervasyon" },
      { id: "rooms", label: "Odalar" },
      { id: "occupancy", label: "Doluluk" },
      { id: "checkin", label: "Check-in / Check-out" },
      { id: "housekeeping", label: "Kat hizmetleri" },
      { id: "guests", label: "Misafirler" },
      { id: "payments", label: "Ödemeler" },
      { id: "reports", label: "Raporlar" },
      { id: "ai", label: "Çiko operatör" },
      { id: "settings", label: "Ayarlar" },
    ],
  },
  wedding: {
    key: "wedding",
    name: "Düğün / Organizasyon",
    host: PANEL_HOST,
    modules: [
      { id: "dashboard", label: "Dashboard" },
      { id: "events", label: "Etkinlikler" },
      { id: "reservations", label: "Rezervasyonlar" },
      { id: "customers", label: "Müşteriler" },
      { id: "seating", label: "Masa planı" },
      { id: "suppliers", label: "Tedarikçiler" },
      { id: "contracts", label: "Sözleşmeler" },
      { id: "deposits", label: "Kapora / tahsilat" },
      { id: "calendar", label: "Takvim" },
      { id: "reports", label: "Raporlar" },
      { id: "ai", label: "Çiko operatör" },
      { id: "settings", label: "Ayarlar" },
    ],
  },
  health: {
    key: "health",
    name: "Klinik / Sağlık",
    host: PANEL_HOST,
    modules: [
      { id: "dashboard", label: "Dashboard" },
      { id: "appointments", label: "Randevular" },
      { id: "patients", label: "Hastalar" },
      { id: "staff", label: "Personel" },
      { id: "sessions", label: "Seanslar" },
      { id: "notes", label: "Notlar" },
      { id: "payments", label: "Ödemeler" },
      { id: "reports", label: "Raporlar" },
      { id: "ai", label: "Çiko operatör" },
      { id: "settings", label: "Ayarlar" },
    ],
  },
};

export function isSectorKey(value: string): value is SectorKey {
  return (SECTOR_KEYS as readonly string[]).includes(value);
}

export function getPanelContract(key: string): PanelContract {
  if (isSectorKey(key)) return PANEL_CONTRACTS[key];
  return PANEL_CONTRACTS.market;
}
