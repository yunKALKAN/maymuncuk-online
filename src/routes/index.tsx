import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <div className="min-h-dvh bg-[#f6f1e8] text-[#1c1915]">
      <header className="mx-auto flex h-16 w-[min(960px,92%)] items-center">
        <span className="text-lg font-semibold">Maymuncuk</span>
      </header>
      <main className="mx-auto w-[min(720px,92%)] py-20">
        <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">Maymuncuk</h1>
        <p className="mt-5 text-lg text-[#57534e]">
          Maymuncuk çoklu işletim sistemidir. Market, restoran, kuaför ve otel için panel açar. Kasa, stok, randevu ve oda tek yerde durur.
        </p>
        <Link to="/muazzam" className="mt-8 inline-block rounded-full bg-[#9a3412] px-5 py-3 text-sm font-semibold text-white">
          Kayıt ol ve panellere git
        </Link>
      </main>
    </div>
  );
}
