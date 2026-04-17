"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { Clock, FilePlus2, ScrollText } from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { useData } from "@/context/data-context";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Empty } from "@/components/ui/empty";
import { formatBRL, percentBelowFipe, timeAgo } from "@/lib/utils";

const STATUS_LABEL: Record<string, { label: string; variant: "primary" | "warning" | "success" | "danger" }> = {
  publicado: { label: "Aprovado e publicado", variant: "success" },
  pendente: { label: "Aguardando aprovação", variant: "warning" },
  recusado: { label: "Recusado", variant: "danger" },
};

export default function MinhasOfertasPage() {
  const { user } = useAuth();
  const { veiculos } = useData();

  const minhas = useMemo(
    () => veiculos.filter((v) => v.autorId === user?.id && v.origem === "cliente"),
    [veiculos, user],
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Minhas ofertas
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Anúncios que você enviou para aprovação.
          </p>
        </div>
        <Link href="/anunciar">
          <Button size="sm">
            <FilePlus2 className="h-4 w-4" />
            Novo
          </Button>
        </Link>
      </div>

      {minhas.length === 0 ? (
        <Empty
          icon={<ScrollText className="h-5 w-5" />}
          title="Você ainda não anunciou nenhum veículo"
          description="Clique abaixo para enviar seu primeiro anúncio. A equipe AutoSampa vai revisar antes de publicar."
          action={
            <Link href="/anunciar">
              <Button>
                <FilePlus2 className="h-4 w-4" />
                Anunciar veículo
              </Button>
            </Link>
          }
        />
      ) : (
        <ul className="space-y-3">
          {minhas
            .sort(
              (a, b) =>
                new Date(b.criadoEm).getTime() -
                new Date(a.criadoEm).getTime(),
            )
            .map((v) => {
              const pct = percentBelowFipe(v.valor, v.valorFipe);
              const st = STATUS_LABEL[v.status];
              return (
                <li
                  key={v.id}
                  className="flex gap-3 rounded-xl border border-border bg-card p-3"
                >
                  <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg bg-muted">
                    {v.fotos[0] && (
                      <Image
                        src={v.fotos[0]}
                        alt=""
                        fill
                        sizes="112px"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold truncate">
                        {v.marca} {v.modelo}
                      </h3>
                      <Badge variant={st.variant}>{st.label}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">
                      {v.versao} · {v.ano}
                    </p>
                    <div className="mt-1 flex items-center gap-3 text-sm">
                      <span className="font-semibold">{formatBRL(v.valor)}</span>
                      {pct > 0 && (
                        <span className="text-[11px] text-[#4ade80]">
                          {pct}% abaixo FIPE
                        </span>
                      )}
                    </div>
                    <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      Enviado {timeAgo(v.criadoEm)}
                    </p>
                    {v.status === "recusado" && v.motivoRecusa && (
                      <p className="mt-1 text-xs text-[#fca5a5]">
                        Motivo: {v.motivoRecusa}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
        </ul>
      )}
    </div>
  );
}
