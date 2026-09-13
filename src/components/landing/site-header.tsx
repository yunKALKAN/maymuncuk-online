import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { BrandMark, Wordmark } from "@/components/brand-mark";
import { Button } from "@/components/ui/button";
import { UserButton } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { NAV } from "@/lib/nav";
import { cn } from "@/lib/utils";
import { useUi } from "@/store/ui";

export function SiteHeader() {
  const openAuth = useUi((s) => s.openAuth);
  const mobileOpen = useUi((s) => s.mobileOpen);
  const setMobileOpen = useUi((s) => s.setMobileOpen);
  const { user } = useCurrentUserState();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-3 min-w-0">
          <BrandMark size={44} />
          <span className="min-w-0">
            <span className="block text-lg font-extrabold leading-none sm:text-xl">
              <Wordmark />
            </span>
            <span className="mt-1 hidden text-xs text-muted-foreground sm:block">
              Akıllı çözümler, gerçek sonuçlar
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href.startsWith("#") ? `/${item.href}` : item.href}
              className="text-xs font-semibold uppercase tracking-wider text-muted-foreground transition-[color] duration-[var(--motion-quick)] hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Button size="sm" variant="outline" className="hidden sm:inline-flex" asChild>
                <Link to="/isletme">İşletmem</Link>
              </Button>
              <div className="hidden sm:block">
                <UserButton />
              </div>
            </>
          ) : (
            <>
              <Button
                variant="ghost"
                size="sm"
                className="hidden sm:inline-flex"
                onClick={() => openAuth("login")}
              >
                Giriş Yap
              </Button>
              <Button
                size="sm"
                className="hidden sm:inline-flex"
                onClick={() => openAuth("register")}
              >
                Hemen Başla
              </Button>
            </>
          )}
          <Button
            variant="outline"
            size="icon"
            className="lg:hidden"
            aria-label={mobileOpen ? "Menüyü kapat" : "Menüyü aç"}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      <div
        className={cn(
          "lg:hidden overflow-hidden border-t border-border bg-surface transition-[max-height,opacity] duration-[var(--motion-fast)] ease-[var(--ease-smooth-out)]",
          mobileOpen ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="flex flex-col gap-1 px-4 py-4">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href.startsWith("#") ? `/${item.href}` : item.href}
              onClick={() => setMobileOpen(false)}
              className="flex h-11 items-center rounded-md px-3 text-sm font-medium text-foreground hover:bg-elevated"
            >
              {item.label}
            </a>
          ))}
          {user ? (
            <Link
              to="/isletme"
              className="mt-2 flex h-11 items-center justify-center rounded-md text-sm text-primary"
              onClick={() => setMobileOpen(false)}
            >
              İşletmeme git
            </Link>
          ) : (
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Button variant="outline" onClick={() => { setMobileOpen(false); openAuth("login"); }}>
                Giriş Yap
              </Button>
              <Button onClick={() => { setMobileOpen(false); openAuth("register"); }}>
                Hemen Başla
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
