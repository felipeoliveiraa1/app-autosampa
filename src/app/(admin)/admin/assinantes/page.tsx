"use client";

import { useMemo } from "react";
import { Crown, MessageCircle, Sparkles, Users } from "lucide-react";
import { USERS } from "@/data/users";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

export default function AssinantesPage() {
  const clientes = useMemo(
    () => USERS.filter((u) => u.role === "cliente"),
    [],
  );

  const ativos = clientes.filter((c) => c.assinatura.ativo).length;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
      <div className="mb-6">
        <div className="inline-flex items-center gap-1.5 text-xs text-primary font-medium mb-2">
          <Users className="h-3.5 w-3.5" />
          Membros
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Assinantes
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {ativos} ativos de {clientes.length} cadastrados
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <ul className="divide-y divide-border">
          {clientes.map((c) => {
            const { ativo, plano, vencimento } = c.assinatura;
            return (
              <li key={c.id} className="flex items-center gap-3 p-4">
                <div className="h-10 w-10 shrink-0 grid place-items-center rounded-full bg-primary/15 text-primary text-sm font-semibold">
                  {c.nome
                    .split(" ")
                    .map((s) => s[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium truncate">{c.nome}</p>
                  <p className="text-xs text-muted-foreground truncate inline-flex items-center gap-1.5">
                    <MessageCircle className="h-3 w-3" />
                    {c.whatsapp} · {c.email}
                  </p>
                </div>
                <div className="text-right">
                  {ativo ? (
                    <>
                      <Badge variant="success">
                        {plano === "vitalicio" ? (
                          <Crown className="h-3 w-3" />
                        ) : (
                          <Sparkles className="h-3 w-3" />
                        )}
                        {plano === "vitalicio" ? "Vitalício" : "Mensal"}
                      </Badge>
                      {plano === "mensal" && vencimento && (
                        <p className="mt-1 text-[11px] text-muted-foreground">
                          Renova em {formatDate(vencimento)}
                        </p>
                      )}
                    </>
                  ) : (
                    <Badge variant="outline">Sem plano</Badge>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
