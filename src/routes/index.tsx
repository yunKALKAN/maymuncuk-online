import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <div className="min-h-dvh bg-[#f6f1e8] text-[#1c1915]">
      <header className="mx-auto flex h-16 w-[min(960px,92%)] items-center justify-between">
        <span className="text-lg font-semibold">Maymuncuk</span>
        <Link to="/login" className="rounded-full bg-[#9a3412] px-4 py-2 text-sm font-semibold text-white">
          Giriş
        </Link>
      </header>
      <main className="mx-auto w-[min(720px,92%)] py-20">
        <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
          Maymuncuk çoklu işletim sistemine hoş geldin.
        </h1>
        <p className="mt-5 text-lg text-[#57534e]">
          Market, restoran, kuaför ve otel panelini açar. Kasa, stok, randevu ve oda tek yerde durur.
        </p>
        <div className="mt-8 flex gap-3">
          <Link to="/muazzam" className="rounded-full bg-[#9a3412] px-5 py-3 text-sm font-semibold text-white">
            Panelleri aç
          </Link>
          <Link to="/login" className="rounded-full border border-[#e7e5e4] bg-white px-5 py-3 text-sm font-semibold">
            Giriş
          </Link>
        </div>
      </main>
    </div>
  );
}
