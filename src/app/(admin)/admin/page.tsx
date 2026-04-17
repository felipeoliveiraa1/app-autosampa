"use client";

import Link from "next/link";
import { useMemo } from "react";
import {
  ArrowRight,
  Car,
  ShieldCheck,
  TrendingDown,
  Users,
} from "lucide-react";
import { useData } from "@/context/data-context";
import { USERS } from "@/data/users";
import { formatBRL, percentBelowFipe, timeAgo } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export default function AdminDashboard() {
  const { veiculos } = useData();

  const stats = useMemo(() => {
    const publicados = veiculos.filter((v) => v.status === "publicado");
    const pendentes = veiculos.filter((v) => v.status === "pendente");
    const assinantesAtivos = USERS.filter(
      (u) => u.role === "cliente" && u.assinatura.ativo,
    ).length;
    const totalClientes = USERS.filter((u) => u.role === "cliente").length;
    const descontoMedio =
      publicados.length === 0
        ? 0
        : Math.round(
            publicados.reduce(
              (acc, v) => acc + percentBelowFipe(v.valor, v.valorFipe),
              0,
            ) / publicados.length,
          );

    return {
      publicados: publicados.length,
      pendentes: pendentes.length,
      assinantesAtivos,
      totalClientes,
      descontoMedio,
    };
  }, [veiculos]);

  const pendentes = useMemo(
    () =>
      veiculos
        .filter((v) => v.status === "pendente")
        .sort(
          (a, b) =>
            new Date(b.criadoEm).getTime() - new Date(a.criadoEm).getTime(),
        )
        .slice(0, 5),
    [veiculos],
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="mb-6">
        <div className="inline-flex items-center gap-1.5 text-xs text-primary font-medium mb-2">
          <ShieldCheck className="h-3.5 w-3.5" />
          Painel Administrativo
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Olá, equipe AutoSampa
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Uma visão rápida da operação hoje.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatCard
          icon={<Car className="h-5 w-5" />}
          label="Veículos publicados"
          value={stats.publicados}
          href="/admin/veiculos"
        />
        <StatCard
          icon={<ShieldCheck className="h-5 w-5" />}
          label="Aguardando aprovação"
          value={stats.pendentes}
          highlight={stats.pendentes > 0}
          href="/admin/aprovacoes"
        />
        <StatCard
          icon={<Users className="h-5 w-5" />}
          label="Assinantes ativos"
          value={`${stats.assinantesAtivos}/${stats.totalClientes}`}
          href="/admin/assinantes"
        />
        <StatCard
          icon={<TrendingDown className="h-5 w-5" />}
          label="Desconto médio FIPE"
          value={`${stats.descontoMedio}%`}
        />
      </div>

      <div className="rounded-2xl border border-border bg-card">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h2 className="text-sm font-semibold">Últimas submissões de clientes</h2>
          <Link
            href="/admin/aprovacoes"
            className="text-xs text-primary hover:underline inline-flex items-center gap-1"
          >
            Ver todas
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        {pendentes.length === 0 ? (
          <div className="p-10 text-center text-sm text-muted-foreground">
            Nenhum anúncio pendente. Tudo em dia!
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {pendentes.map((v) => (
              <li key={v.id} className="flex items-center gap-3 px-5 py-3">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium truncate">
                    {v.marca} {v.modelo}{" "}
                    <span className="text-muted-foreground">· {v.ano}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatBRL(v.valor)} · enviado {timeAgo(v.criadoEm)}
                  </p>
                </div>
                <Badge variant="warning">Pendente</Badge>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  highlight,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: number | string;
  highlight?: boolean;
  href?: string;
}) {
  const content = (
    <div
      className={`rounded-2xl border bg-card p-5 transition-all ${
        highlight
          ? "border-primary/50 shadow-lg shadow-primary/5"
          : "border-border"
      } ${href ? "hover:border-primary/40" : ""}`}
    >
      <div className="flex items-center gap-2 text-muted-foreground text-xs font-medium uppercase tracking-wider">
        <span className={highlight ? "text-primary" : ""}>{icon}</span>
        {label}
      </div>
      <p className="mt-2 text-3xl font-bold">{value}</p>
    </div>
  );
  return href ? <Link href={href}>{content}</Link> : content;
}
