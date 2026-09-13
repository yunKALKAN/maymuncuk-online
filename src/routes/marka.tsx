import { createFileRoute, Link } from "@tanstack/react-router";
import { BrandMark, Wordmark } from "@/components/brand-mark";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";
import { Badge } from "@/components/ui/badge";
import { BRAND, LICENSE_CLAUSES } from "@/lib/brand";

export const Route = createFileRoute("/marka")({ component: BrandPage });

function BrandPage() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <Badge variant="brass">Resmi marka kiti</Badge>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          <Wordmark />
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Maskot, kelime markası ve renkler tescile aday lisanslı varlıklar
          olarak kilitlendi. Aşağıdaki kurallar basın, ortaklık ve ürün
          yüzeyleri içindir.
        </p>

        <section className="mt-10 grid gap-6 sm:grid-cols-2">
          <figure className="rounded-xl border border-border bg-card p-6">
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-primary">
              Amblem
            </p>
            <div className="flex items-center justify-center py-6">
              <BrandMark size={180} />
            </div>
            <figcaption className="text-center text-xs text-muted-foreground">
              Dairesel işaret · başlık ve favicon
            </figcaption>
          </figure>
          <figure className="rounded-xl border border-border bg-card p-6">
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-primary">
              Karakter
            </p>
            <div className="flex items-center justify-center py-6">
              <BrandMark variant="hero" size={180} />
            </div>
            <figcaption className="text-center text-xs text-muted-foreground">
              HUD vizörlü resmi maskot
            </figcaption>
          </figure>
        </section>

        <section className="mt-10 rounded-xl border border-border bg-card p-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-primary">
            Kelime markası
          </p>
          <p className="font-display text-3xl font-extrabold sm:text-4xl">
            <Wordmark />
          </p>
          <p className="mt-2 text-lg text-muted-foreground">
            {BRAND.tagline}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-extrabold tracking-tight">Renkler</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {BRAND.colors.map((c) => (
              <div
                key={c.hex}
                className="overflow-hidden rounded-lg border border-border"
              >
                <div className="h-16" style={{ background: c.hex }} />
                <div className="p-3">
                  <p className="text-sm font-semibold">{c.name}</p>
                  <p className="font-mono text-xs text-muted-foreground">
                    {c.hex}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{c.use}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-extrabold tracking-tight">Lisans</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            © {BRAND.year} {BRAND.owner}. All rights reserved. {BRAND.tm} tescile aday markadır.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {LICENSE_CLAUSES.map((clause) => (
              <article
                key={clause.title}
                className="rounded-lg border border-border bg-surface p-4"
              >
                <h3 className="text-sm font-bold">{clause.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {clause.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        <p className="mt-10 text-sm text-muted-foreground">
          <Link to="/" className="text-primary hover:underline">
            Ana sayfaya dön
          </Link>
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
