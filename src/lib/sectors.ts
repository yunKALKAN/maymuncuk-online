export type SectorCategory = "perakende" | "hizmet" | "turizm";

export type Sector = {
  id: string;
  name: string;
  shortName: string;
  category: SectorCategory;
  tag: string;
  summary: string;
  modules: string[];
  why: string;
  roi: string;
  demo: {
    subtitle: string;
    ciroLabel: string;
    ciro: string;
    volumeLabel: string;
    volume: string;
    alertLabel: string;
    alert: string;
    aiNote: string;
    activities: { title: string; meta: string; tone: "good" | "warn" | "info" }[];
    products: { name: string; stock: number; price: number }[];
  };
};

export const CATEGORIES: { id: "all" | SectorCategory; label: string }[] = [
  { id: "all", label: "Tümü" },
  { id: "perakende", label: "Perakende" },
  { id: "hizmet", label: "Hizmet" },
  { id: "turizm", label: "Turizm" },
];

export const SECTORS: Sector[] = [
  {
    id: "market",
    name: "Market / Perakende",
    shortName: "Market",
    category: "perakende",
    tag: "Akıllı stok",
    summary:
      "Stok tahmini, hızlı kasa, son kullanma alarmları ve tedarikçi siparişi tek yüzeyde.",
    modules: [
      "Barkod okuyucu entegrasyonu",
      "Otomatik SKT uyarısı",
      "Toptancı sipariş otomasyonu",
      "Hızlı kasa POS",
    ],
    why: "Barkodlu hızlı satış, kritik stok uyarıları, toptancı siparişi ve gün sonu z-raporu.",
    roi: "Aylık 18 saat stok sayım tasarrufu",
    demo: {
      subtitle: "Akıllı POS ve stok",
      ciroLabel: "Bugünkü ciro",
      ciro: "24.580",
      volumeLabel: "İşlem",
      volume: "186 satış",
      alertLabel: "Kritik stok",
      alert: "4 ürün",
      aiNote: "Süt ve yumurtada yarın teslim önerilir.",
      activities: [
        { title: "Süt 1L stok eşiğinin altında", meta: "2 dk önce", tone: "warn" },
        { title: "Tedarikçi siparişi hazırlandı — 14 kalem", meta: "18 dk önce", tone: "info" },
        { title: "Kasa 2: ₺240 nakit çekildi", meta: "41 dk önce", tone: "good" },
        { title: "SKT: yoğurt (8 adet) 2 gün", meta: "1 sa önce", tone: "warn" },
      ],
      products: [
        { name: "Süt 1L", stock: 6, price: 42 },
        { name: "Ekmek", stock: 48, price: 15 },
        { name: "Yumurta 15’li", stock: 4, price: 95 },
        { name: "Ayçiçek yağı 2L", stock: 11, price: 189 },
      ],
    },
  },
  {
    id: "restaurant",
    name: "Restoran / Kafe",
    shortName: "Restoran",
    category: "hizmet",
    tag: "QR & masa",
    summary:
      "Dijital menü, mutfak ekranı, rezervasyon ve masa akışı aynı ritimde yürür.",
    modules: [
      "Canlı masa ve rezervasyon",
      "Adisyon ve mutfak fişi",
      "QR menü güncelleme",
      "Paket servis takibi",
    ],
    why: "QR menü, garson çağırma, mutfak ekranı (KDS) ve paket servis aynı ritimde.",
    roi: "Sipariş teslim süresinde %35 hızlanma",
    demo: {
      subtitle: "Salon ve mutfak",
      ciroLabel: "Bugünkü ciro",
      ciro: "38.900",
      volumeLabel: "Adisyon",
      volume: "74 masa",
      alertLabel: "Boşta",
      alert: "2 masa",
      aiNote: "Akşam 19:30 için 3 masa boş; walk-in açılabilir.",
      activities: [
        { title: "Masa 7 — ana yemek mutfağa iletildi", meta: "1 dk önce", tone: "info" },
        { title: "Rezervasyon: 4 kişilik, 20:00", meta: "12 dk önce", tone: "good" },
        { title: "Masa 3 hesap istedi", meta: "16 dk önce", tone: "warn" },
        { title: "Tiramisu tükendi, menüden düşüldü", meta: "34 dk önce", tone: "warn" },
      ],
      products: [
        { name: "Günün çorbası", stock: 18, price: 95 },
        { name: "Izgara levrek", stock: 9, price: 420 },
        { name: "Espresso", stock: 120, price: 75 },
        { name: "Tiramisu", stock: 0, price: 165 },
      ],
    },
  },
  {
    id: "salon",
    name: "Kuaför / Güzellik",
    shortName: "Salon",
    category: "hizmet",
    tag: "Randevu",
    summary:
      "Uzman takvimi, otomatik teyit ve sadakat puanı — boş koltuk azalır.",
    modules: [
      "WhatsApp onay botu",
      "Personel randevu takvimi",
      "Müşteri geçmiş formları",
      "Ürün satış ve prim takibi",
    ],
    why: "Otomatik WhatsApp teyidi, personel prim takibi ve seans paketleri.",
    roi: "Unutulan randevularda %80 azalma",
    demo: {
      subtitle: "Randevu ve sadakat",
      ciroLabel: "Bugünkü ciro",
      ciro: "14.200",
      volumeLabel: "Randevu",
      volume: "19 seans",
      alertLabel: "Yeni talep",
      alert: "3 kişi",
      aiNote: "Yarın 11:00 boş; renk paketi kampanyası önerilir.",
      activities: [
        { title: "Ayşe K. randevuyu onayladı", meta: "5 dk önce", tone: "good" },
        { title: "Renk + kesim — Elif, 14:30", meta: "22 dk önce", tone: "info" },
        { title: "Teyitsiz randevu: Mehmet, 16:00", meta: "1 sa önce", tone: "warn" },
        { title: "Sadakat: 10. seans hediye tanımlandı", meta: "dün", tone: "good" },
      ],
      products: [
        { name: "Kadın kesim", stock: 99, price: 450 },
        { name: "Renk", stock: 99, price: 1200 },
        { name: "Sakal tıraşı", stock: 99, price: 250 },
        { name: "Keratin bakım", stock: 8, price: 1800 },
      ],
    },
  },
  {
    id: "hotel",
    name: "Otel / Konaklama",
    shortName: "Otel",
    category: "turizm",
    tag: "Doluluk",
    summary:
      "Oda durumu, check-in, kat hizmetleri ve kanal bildirimleri tek panelde.",
    modules: [
      "Kanal yöneticisi entegrasyonu",
      "Oda servisi ve minibar",
      "Kimlik bildirim hazırlığı",
      "Memnuniyet anketi",
    ],
    why: "Oda doluluk takvimi, çok dilli resepsiyon ve kat hizmetleri görev paneli.",
    roi: "Doğrudan rezervasyonlarda %25 artış",
    demo: {
      subtitle: "Ön büro ve kat",
      ciroLabel: "Bugünkü ciro",
      ciro: "62.100",
      volumeLabel: "Doluluk",
      volume: "%88",
      alertLabel: "Çıkış",
      alert: "5 oda",
      aiNote: "Cuma-Pazar için 6 oda kaldı; erken check-in satılabilir.",
      activities: [
        { title: "Oda 204 check-in tamam", meta: "4 dk önce", tone: "good" },
        { title: "Oda 118 — minibar eksiği", meta: "19 dk önce", tone: "warn" },
        { title: "Booking.com: 2 gecelik yeni rezervasyon", meta: "33 dk önce", tone: "info" },
        { title: "Kat: 3 oda hazır olarak işaretlendi", meta: "1 sa önce", tone: "good" },
      ],
      products: [
        { name: "Standart oda", stock: 8, price: 1850 },
        { name: "Deniz manzara", stock: 3, price: 2750 },
        { name: "Kahvaltı eki", stock: 40, price: 280 },
        { name: "Transfer", stock: 6, price: 650 },
      ],
    },
  },
  {
    id: "wedding",
    name: "Düğün & Davet",
    shortName: "Organizasyon",
    category: "hizmet",
    tag: "Planlama",
    summary:
      "Masa düzeni, tedarikçi sözleşmeleri ve aşamalı ödemeler tek takvimde.",
    modules: [
      "İnteraktif masa düzeni",
      "Aşamalı kapora ve tahsilat",
      "Tedarikçi koordinasyon panosu",
      "SMS LCV toplama",
    ],
    why: "Masa oturma planı, tedarikçi zaman çizelgesi ve sözleşmeler tek takvimde.",
    roi: "Organizasyonel hata oranında belirgin düşüş",
    demo: {
      subtitle: "Etkinlik planı",
      ciroLabel: "Bu ay ciro",
      ciro: "120.000",
      volumeLabel: "Etkinlik",
      volume: "4 tarih",
      alertLabel: "Kapora",
      alert: "1 sözleşme",
      aiNote: "12 Ekim için pasta tedarikçisi henüz onaylanmadı.",
      activities: [
        { title: "Yılmaz & Demir — 2. ödeme alındı", meta: "11 dk önce", tone: "good" },
        { title: "Çiçekçi teklifi bekleniyor", meta: "2 sa önce", tone: "warn" },
        { title: "Masa planı v3 kaydedildi (220 kişi)", meta: "dün", tone: "info" },
        { title: "DJ sözleşmesi imzalandı", meta: "dün", tone: "good" },
      ],
      products: [
        { name: "Salon A — 200 kişi", stock: 1, price: 85000 },
        { name: "Kokteyl paket", stock: 4, price: 18000 },
        { name: "Işık & sahne", stock: 2, price: 12000 },
        { name: "Gelin odası", stock: 1, price: 4500 },
      ],
    },
  },
  {
    id: "health",
    name: "Klinik & Sağlık",
    shortName: "Klinik",
    category: "hizmet",
    tag: "Randevu",
    summary:
      "Hasta kartı, seans hatırlatması ve sarf stoku — randevu boşluğu kapanır.",
    modules: [
      "Hasta dosyası ve anamnez",
      "Randevu SMS hatırlatma",
      "Klinik gelir-gider dengesi",
      "Cihaz bakım takvimi",
    ],
    why: "Hasta randevu akışı, seans notları ve gizlilik uyumlu arşiv.",
    roi: "Hasta bekleme süresinde %45 düşüş",
    demo: {
      subtitle: "Klinik operasyon",
      ciroLabel: "Bugünkü ciro",
      ciro: "14.760",
      volumeLabel: "Seans",
      volume: "22 hasta",
      alertLabel: "Sarf",
      alert: "1 kalem",
      aiNote: "Öğleden sonra 3 kontrol randevusu üst üste — 15 dk kaydırın.",
      activities: [
        { title: "14:00 kontrol — hatırlatma iletildi", meta: "3 dk önce", tone: "info" },
        { title: "Eldiven M stok kritik", meta: "28 dk önce", tone: "warn" },
        { title: "Yeni hasta kartı açıldı", meta: "1 sa önce", tone: "good" },
        { title: "Dr. Kaya’nın 16:30’u boşaldı", meta: "2 sa önce", tone: "warn" },
      ],
      products: [
        { name: "Kontrol muayenesi", stock: 99, price: 750 },
        { name: "Dolgu seansı", stock: 99, price: 2200 },
        { name: "Eldiven M", stock: 1, price: 189 },
        { name: "Anestezi kartuş", stock: 24, price: 42 },
      ],
    },
  },
];

export function getSector(id: string): Sector {
  return SECTORS.find((s) => s.id === id) ?? SECTORS[0];
}
