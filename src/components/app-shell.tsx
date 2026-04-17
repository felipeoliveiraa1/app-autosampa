"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  Car,
  CircleUser,
  LayoutDashboard,
  LogOut,
  Megaphone,
  ScrollText,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
};

const CLIENT_NAV: NavItem[] = [
  { href: "/veiculos", label: "Veículos", icon: Car },
  { href: "/anunciar", label: "Anunciar", icon: Megaphone },
  { href: "/minhas-ofertas", label: "Minhas", icon: ScrollText },
  { href: "/perfil", label: "Perfil", icon: CircleUser },
];

const ADMIN_NAV: NavItem[] = [
  { href: "/admin", label: "Painel", icon: LayoutDashboard },
  { href: "/admin/veiculos", label: "Veículos", icon: Car },
  { href: "/admin/aprovacoes", label: "Aprovar", icon: ShieldCheck },
  { href: "/admin/assinantes", label: "Membros", icon: Users },
];

export function AppShell({
  area,
  children,
}: {
  area: "cliente" | "admin";
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, loading, logout } = useAuth();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (area === "admin" && user.role !== "admin") {
      router.replace("/veiculos");
      return;
    }
    if (area === "cliente" && user.role === "admin") {
      router.replace("/admin");
      return;
    }
    if (area === "cliente" && !user.assinatura.ativo) {
      router.replace("/assinatura");
      return;
    }
  }, [area, user, loading, router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen grid place-items-center bg-black">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  const nav = area === "admin" ? ADMIN_NAV : CLIENT_NAV;

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background">
      {/* Sidebar (desktop) */}
      <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-border bg-card/40 p-4">
        <Link
          href={area === "admin" ? "/admin" : "/veiculos"}
          className="mb-8 mt-2 block"
        >
          <Image
            src="/logo-horizontal.webp"
            alt="AutoSampa"
            width={200}
            height={100}
            className="w-40 h-auto"
          />
        </Link>

        {area === "admin" && (
          <div className="mb-4 inline-flex items-center gap-1.5 self-start rounded-full border border-primary/40 bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
            <ShieldCheck className="h-3 w-3" /> Painel Admin
          </div>
        )}

        <nav className="flex flex-col gap-1">
          {nav.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/admin" && pathname.startsWith(item.href));
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted",
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto rounded-xl border border-border bg-card p-3">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 shrink-0 grid place-items-center rounded-full bg-primary/15 text-primary text-sm font-semibold">
              {user.nome.split(" ").map((s) => s[0]).slice(0, 2).join("")}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium truncate">{user.nome}</p>
              <p className="text-xs text-muted-foreground truncate">
                {user.email}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            full
            className="mt-2 justify-start text-muted-foreground"
            onClick={() => {
              logout();
              router.replace("/login");
            }}
          >
            <LogOut className="h-4 w-4" />
            Sair
          </Button>
        </div>
      </aside>

      {/* Mobile header */}
      <header className="md:hidden sticky top-0 z-30 flex items-center justify-between border-b border-border bg-background/95 backdrop-blur px-4 py-3">
        <Link href={area === "admin" ? "/admin" : "/veiculos"}>
          <Image
            src="/logo-horizontal.webp"
            alt="AutoSampa"
            width={140}
            height={70}
            className="w-28 h-auto"
          />
        </Link>
        <div className="flex items-center gap-2">
          {area === "admin" && (
            <span className="inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
              Admin
            </span>
          )}
          <button
            onClick={() => {
              logout();
              router.replace("/login");
            }}
            className="h-9 w-9 grid place-items-center rounded-full bg-muted text-muted-foreground hover:text-foreground"
            aria-label="Sair"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 min-w-0 pb-24 md:pb-6">{children}</main>

      {/* Bottom nav (mobile) */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-border bg-background/95 backdrop-blur">
        <div className="grid grid-cols-4">
          {nav.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/admin" && pathname.startsWith(item.href));
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-1 py-3 text-[10px] font-medium",
                  active ? "text-primary" : "text-muted-foreground",
                )}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
