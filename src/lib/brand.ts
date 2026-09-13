export const BRAND = {
  name: "Maymuncuk",
  domain: "Maymuncuk.online",
  tm: "Maymuncuk™",
  owner: "Speak and Go Ltd.",
  year: 2026,
  tagline: "Akıllı çözümler, gerçek sonuçlar",
  colors: [
    { name: "Lacivert", hex: "#020914", use: "Zemin" },
    { name: "Yüzey", hex: "#071526", use: "Kart ve şerit" },
    { name: "Mavi", hex: "#1688ff", use: "Birincil işaret" },
    { name: "Camgöbeği", hex: "#38bdf8", use: "Vurgu" },
    { name: "Zümrüt", hex: "#25d99d", use: "Durum / iyi" },
    { name: "Maskot", hex: "#c47a3a", use: "Kürk" },
  ],
} as const;

/** Locked legal line for every product and panel footer. */
export const COPYRIGHT = "© 2026 Speak and Go Ltd. All rights reserved.";

export const LICENSE_CLAUSES = [
  {
    title: "Sahiplik",
    body: "Maymuncuk™ adı, maymun maskotu, mavi halka amblemi ve Maymuncuk.online kelime markası Speak and Go Ltd.’e aittir. Tüm hakları saklıdır.",
  },
  {
    title: "İzinli kullanım",
    body: "Basın, ortaklık ve atıf için amblem ve kelime markası orijinal oranlarında, renk paletini bozmadan kullanılabilir. Maymuncuk™ ibaresi korunur.",
  },
  {
    title: "Yasaklar",
    body: "Logoyu yeniden renklendirmek, eğmek, gölge veya ışıltı eklemek, parçalamak, emoji ile değiştirmek veya başka bir maskotla birleştirmek yasaktır.",
  },
  {
    title: "Tescil durumu",
    body: "Maymuncuk™ tescile aday bir markadır. ® işareti kullanılmaz. Ticari lisans, beyaz etiket ve devir yazılı sözleşme ister.",
  },
] as const;
