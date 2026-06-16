import Link from "@/lib/compat-link";
import { Trophy, Calendar, Users, Home } from "lucide-react";
import type { ReactNode } from "react";

const navItems = [
  { to: "/", label: "Início", icon: Home },
  { to: "/tournament", label: "Torneio", icon: Trophy },
  { to: "/results", label: "Resultados", icon: Calendar },
  { to: "/teams", label: "Seleções", icon: Users },
];

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 glass-strong">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <div className="relative h-9 w-9 rounded-xl gradient-brasil grid place-items-center shadow-lg group-hover:scale-110 transition-transform">
              <img src="/logo.png" alt="Trophy" className="h-8 w-8" />
            </div>
            <div className="hidden sm:block leading-tight">
              <div className="text-xs text-muted-foreground tracking-widest font-semibold">
                COPA 2026
              </div>
              <div className="font-display font-bold text-sm">Copa do Mundo Explore</div>
            </div>
          </Link>
          <nav className="flex items-center gap-1 sm:gap-2">
            {navItems.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                activeOptions={{ exact: to === "/" }}
                className="px-2.5 sm:px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors flex items-center gap-2"
                activeProps={{
                  className:
                    "!text-foreground !bg-[var(--brasil-green)]/20 ring-1 ring-[var(--brasil-yellow)]/30",
                }}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden md:inline">{label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-white/5 mt-20">
        <div className="mx-auto max-w-7xl px-6 py-8 text-sm text-muted-foreground flex flex-col sm:flex-row justify-between gap-3">
          <div>© 2026 Copa do Mundo - Explore · Dados ilustrativos</div>
          <div className="flex items-center gap-2">
            Feito com <span className="text-gradient-brasil font-bold">paixão brasileira</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
