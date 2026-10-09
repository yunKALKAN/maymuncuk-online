import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <div className="min-h-dvh bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 text-stone-900">
      <header className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 text-xl font-bold text-white">M</div>
          <span className="text-lg font-semibold tracking-tight">Maymuncuk</span>
        </div>
        <Link to="/login" className="rounded-full bg-stone-900 px-5 py-2 text-sm font-medium text-white hover:bg-stone-800">Giriş</Link>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-16 text-center">
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
          Maymuncuk Çoklu İşletim Sistemine<br />
          <span className="bg-gradient-to-r from-orange-500 to-rose-500 bg-clip-text text-transparent">Hoş Geldiniz</span>
        </h1>

        <div className="mt-10 flex justify-center gap-4">
          <div className="h-40 w-40 rounded-2xl bg-gradient-to-br from-orange-200 to-rose-200 shadow-lg" />
          <div className="h-40 w-40 rounded-2xl bg-gradient-to-br from-amber-200 to-orange-300 shadow-lg" />
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-lg text-stone-600">
          Maymuncuk, birden fazla işletmeyi tek panelden yönetmeni sağlar: kasa, stok, randevu ve oda yönetimi. Sektörüne uygun panelleri aç, işletmeni büyüt.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link to="/muazzam" className="rounded-full bg-gradient-to-r from-orange-500 to-rose-500 px-8 py-3 text-sm font-semibold text-white shadow-lg hover:opacity-90">Panelleri aç</Link>
          <Link to="/login" className="rounded-full border border-stone-300 bg-white px-8 py-3 text-sm font-semibold text-stone-800 hover:bg-stone-50">Kayıt ol / Giriş</Link>
        </div>
      </main>
    </div>
  );
}
