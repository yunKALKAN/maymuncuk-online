import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/muazzam")({ component: MuazzamPanel });

const SECTORS = ["Market", "Restoran", "Kuaför", "Otel", "Düğün"];

function MuazzamPanel() {
  return (
    <main className="grid min-h-dvh grid-cols-[220px_1fr] bg-[#f6f1e8] text-[#1c1915]">
      <aside className="border-r border-[#e4dccf] px-4 py-6">
        <p className="text-xs font-semibold tracking-[0.16em] text-[#0f766e]">SEKTÖR</p>
        <ul className="mt-4 space-y-2 text-sm">
          {SECTORS.map((name) => (
            <li key={name} className="rounded-md px-3 py-2">
              {name}
            </li>
          ))}
        </ul>
      </aside>
      <section className="px-8 py-8">
        <p className="text-xs font-semibold tracking-[0.14em] text-[#0f766e]">
          MAYMUNCUK / MUAZZAM
        </p>
        <h1 className="mt-2 text-3xl font-semibold">Muazzam panel</h1>
        <p className="mt-3 max-w-xl text-sm text-[#5c564c]">
          Stüdyo çalışma alanı. Sektör seçimi solda. Fotoğraf yığını yok.
        </p>
        <Link to="/" className="mt-6 inline-block text-sm text-[#0f766e]">
          Ana sayfa
        </Link>
      </section>
    </main>
  );
}
