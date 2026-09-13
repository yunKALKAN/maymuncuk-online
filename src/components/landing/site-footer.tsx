import { Link } from "@tanstack/react-router";
import { BrandMark, Wordmark } from "@/components/brand-mark";
import { Button } from "@/components/ui/button";
import { COPYRIGHT } from "@/lib/brand";
import { NAV } from "@/lib/nav";
import { useUi } from "@/store/ui";

export function SiteFooter() {
  const openAuth = useUi((s) => s.openAuth);

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <BrandMark size={40} />
              <div>
                <p className="text-lg font-extrabold leading-none">
                  <Wordmark />
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Akıllı çözümler, gerçek sonuçlar
                </p>
              </div>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              KOBİ panelleri ve sade yapay zekâ. MucizeWORK ekosisteminin bir
              parçasıdır. Maskot ve kelime markası lisanslıdır.
            </p>
            <p className="flex items-center gap-2 text-xs text-good">
              <span className="size-1.5 rounded-full bg-good" />
              Sistemler açık
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest">
              Hızlı erişim
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a href={`/${item.href}`} className="hover:text-foreground">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest">
              Ekosistem
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a
                  href="https://speakandgopanel.info"
                  className="hover:text-foreground"
                >
                  SpeakAndGoPanel
                </a>
              </li>
              <li>SpeakAndGo</li>
              <li>MIOS</li>
              <li>MucizeWORK</li>
              <li>
                <a href="/#etik" className="hover:text-foreground">
                  Etik fon
                </a>
              </li>
              <li>
                <Link to="/marka" className="hover:text-foreground">
                  Marka ve lisans
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest">
              Sosyal misyon
            </h4>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
              Teknoloji insan içindir. Geleceği birlikte kurarız.
            </p>
            <Button className="w-full" onClick={() => openAuth("register")}>
              Aramıza katıl
            </Button>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{COPYRIGHT}</p>
          <p className="flex gap-4">
            <Link to="/marka" className="hover:text-foreground">
              Marka lisansı
            </Link>
            <span>Gizlilik</span>
            <span>KVKK</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
