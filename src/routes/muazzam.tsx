import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/muazzam")({ component: MuazzamPanel });

const SECTORS = [
  { id: "market", name: "Market", modules: ["Tezgâh", "Satış", "Stok", "SKT"] },
  { id: "restoran", name: "Restoran", modules: ["Masa", "Mutfak", "Sipariş", "Adisyon"] },
  { id: "kuafor", name: "Kuaför", modules: ["Randevu", "Koltuk", "Komisyon"] },
  { id: "otel", name: "Otel", modules: ["Oda", "Rezervasyon", "Check-in"] },
  { id: "dugun", name: "Düğün", modules: ["Salon", "Teklif", "Masa planı"] },
];

function MuazzamPanel() {
  const [sectorId, setSectorId] = useState(SECTORS[0].id);
  const sector = SECTORS.find((item) => item.id === sectorId) ?? SECTORS[0];

  return (
    <main className="min-h-dvh bg-[#f6f1e8] text-[#1c1915]">
      <header className="border-b border-[#e4dccf] px-6 py-4">
        <p className="text-xs font-semibold tracking-[0.14em] text-[#0f766e]">MAYMUNCUK / MUAZZAM</p>
        <h1 className="mt-1 text-2xl font-semibold">Sektör seçimi</h1>
      </header>
      <section className="grid gap-3 px-6 py-6 sm:grid-cols-2 lg:grid-cols-3">
        {SECTORS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSectorId(item.id)}
            className={
              item.id === sector.id
                ? "rounded-xl border border-[#0f766e] bg-white p-4 text-left"
                : "rounded-xl border border-[#e4dccf] bg-white p-4 text-left"
            }
          >
            <span className="text-base font-semibold">{item.name}</span>
            <span className="mt-2 block text-sm text-[#5c564c]">{item.modules.join(" · ")}</span>
          </button>
        ))}
      </section>
      <section className="px-6 pb-8">
        <p className="text-sm">Seçilen: {sector.name}</p>
        <Link to="/panel" className="mt-3 inline-block text-sm text-[#0f766e]">
          Paneli aç
        </Link>
      </section>
    </main>
  );
}
