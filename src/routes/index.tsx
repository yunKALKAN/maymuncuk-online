import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <div className="min-h-dvh bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 text-stone-900">
      <header className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 text-xl font-bold text-white">
            M
          </div>
          <span className="text-lg font-semibold tracking-tight">Maymuncuk</span>
        </div>
        <Link
          to="/login"
          className="rounded-full bg-stone-900 px-5 py-2 text-sm font-medium text-white hover:bg-stone-800"
        >
          Giriş
        </Link>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-16 text-center">
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
          Maymuncuk Çoklu İşletim Sistemine
          <br />
          <span className="bg-gradient-to-r from-orange-500 to-rose-500 bg-clip-text text-transparent">
            Hoş Geldiniz
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-stone-600">
          Tek panelden kasa, stok, randevu ve oda yönetimi. Sektörün ne olursa olsun
          Maymuncuk işletmeni çalıştırır.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/muazzam"
            className="rounded-full bg-gradient-to-r from-orange-500 to-rose-500 px-7 py-3 text-sm font-semibold text-white shadow-lg hover:opacity-90"
          >
            Panelleri Aç
          </Link>
          <Link
            to="/login"
            className="rounded-full border border-stone-300 px-7 py-3 text-sm font-semibold text-stone-700 hover:bg-white"
          >
            Kaydol
          </Link>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl bg-white/70 p-8 shadow-sm backdrop-blur">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 text-3xl">
              🐒
            </div>
            <h2 className="text-xl font-semibold">İşletim Sistemi</h2>
            <p className="mt-2 text-sm text-stone-600">
              Her işletme için tek bir merkez: satış, stok, personel, rapor.
            </p>
          </div>
          <div className="rounded-2xl bg-white/70 p-8 shadow-sm backdrop-blur">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-rose-100 text-3xl">
              🌐
            </div>
            <h2 className="text-xl font-semibold">Ekosistem</h2>
            <p className="mt-2 text-sm text-stone-600">
              Market, otel, kuaför, restoran, klinik, emlak — hepsi aynı altyapıda.
            </p>
          </div>
        </div>
      </main>

      <footer className="py-8 text-center text-xs text-stone-400">
        © 2026 Maymuncuk. Tüm hakları saklıdır.
      </footer>
    </div>
  );
}
