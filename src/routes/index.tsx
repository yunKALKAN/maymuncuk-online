import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <div className="min-h-dvh bg-[#f6f1e8] text-[#1c1915]">
      <header className="mx-auto flex h-16 w-[min(1040px,92%)] items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo-mark.jpg" alt="Maymuncuk" className="h-11 w-11 rounded-2xl object-cover" />
          <div>
            <p className="text-sm font-semibold">Maymuncuk</p>
            <p className="text-xs text-[#9a3412]">MucizeWORK ekosistemi</p>
          </div>
        </div>
        <Link to="/login" className="rounded-full bg-[#9a3412] px-4 py-2 text-sm font-semibold text-white">
          Giriş yap
        </Link>
      </header>
      <main className="mx-auto grid w-[min(1040px,92%)] items-center gap-10 py-16 lg:grid-cols-2">
        <div>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
            Maymuncuk çoklu işletim sistemine hoş geldin.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-[#57534e]">
            Market, restoran, kuaför ve otel için panel açar. Kasa, stok, randevu ve oda tek yerde durur.
          </p>
          <div className="mt-8 flex gap-3">
            <Link to="/muazzam" className="rounded-full bg-[#9a3412] px-5 py-3 text-sm font-semibold text-white">
              Panelleri aç
            </Link>
            <Link to="/login" className="rounded-full border border-[#e7e5e4] bg-white px-5 py-3 text-sm font-semibold">
              Giriş yap
            </Link>
          </div>
        </div>
        <img src="/logo-hero.jpg" alt="Maymuncuk" className="w-full rounded-3xl object-cover" />
      </main>
    </div>
  );
}
