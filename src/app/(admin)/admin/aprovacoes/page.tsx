"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  Check,
  Clock,
  MessageCircle,
  ShieldCheck,
  X,
} from "lucide-react";
import { useData } from "@/context/data-context";
import { USERS } from "@/data/users";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Empty } from "@/components/ui/empty";
import { formatBRL, formatKm, percentBelowFipe, timeAgo } from "@/lib/utils";

export default function AprovacoesPage() {
  const { veiculos, updateVeiculo } = useData();
  const [recusandoId, setRecusandoId] = useState<string | null>(null);
  const [motivo, setMotivo] = useState("");

  const pendentes = useMemo(
    () =>
      veiculos
        .filter((v) => v.status === "pendente")
        .sort(
          (a, b) =>
            new Date(b.criadoEm).getTime() -
            new Date(a.criadoEm).getTime(),
        ),
    [veiculos],
  );

  const aprovar = (id: string) => {
    updateVeiculo(id, { status: "publicado" });
  };

  const confirmarRecusa = (id: string) => {
    updateVeiculo(id, {
      status: "recusado",
      motivoRecusa: motivo.trim() || "Não atende aos critérios da comunidade.",
    });
    setRecusandoId(null);
    setMotivo("");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
      <div className="mb-6">
        <div className="inline-flex items-center gap-1.5 text-xs text-primary font-medium mb-2">
          <ShieldCheck className="h-3.5 w-3.5" />
          Moderação
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Aprovações pendentes
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Veículos enviados por clientes aguardando sua revisão.
        </p>
      </div>

      {pendentes.length === 0 ? (
        <Empty
          icon={<ShieldCheck className="h-5 w-5" />}
          title="Tudo em dia!"
          description="Nenhum anúncio aguardando aprovação no momento."
        />
      ) : (
        <ul className="space-y-4">
          {pendentes.map((v) => {
            const autor = USERS.find((u) => u.id === v.autorId);
            const pct = percentBelowFipe(v.valor, v.valorFipe);
            const emRecusa = recusandoId === v.id;
            return (
              <li
                key={v.id}
                className="rounded-2xl border border-border bg-card overflow-hidden"
              >
                <div className="flex flex-col md:flex-row gap-4 p-4">
                  <div className="relative h-40 md:h-32 md:w-48 shrink-0 overflow-hidden rounded-xl bg-muted">
                    {v.fotos[0] && (
                      <Image
                        src={v.fotos[0]}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 200px, 100vw"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold">
                        {v.marca} {v.modelo}
                      </h3>
                      <Badge variant="warning">Pendente</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {v.versao} · {v.ano} · {formatKm(v.km)} · {v.localizacao}
                    </p>
                    <div className="mt-2 flex items-center gap-3 text-sm">
                      <span className="font-semibold">{formatBRL(v.valor)}</span>
                      {pct > 0 && (
                        <Badge variant="primary" className="text-[10px]">
                          {pct}% abaixo FIPE
                        </Badge>
                      )}
                      <span className="text-xs text-muted-foreground inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {timeAgo(v.criadoEm)}
                      </span>
                    </div>
                    {v.descricao && (
                      <p className="mt-2 text-xs text-muted-foreground line-clamp-2">
                        {v.descricao}
                      </p>
                    )}
                    {autor && (
                      <div className="mt-2 inline-flex items-center gap-2 text-xs rounded-lg border border-border bg-input/50 px-2.5 py-1">
                        <MessageCircle className="h-3 w-3 text-muted-foreground" />
                        <span className="font-medium">{autor.nome}</span>
                        <span className="text-muted-foreground">
                          · {autor.whatsapp}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {emRecusa ? (
                  <div className="border-t border-border bg-input/30 p-4">
                    <label className="text-xs font-medium block mb-2">
                      Motivo da recusa (opcional — será visível ao cliente)
                    </label>
                    <textarea
                      value={motivo}
                      onChange={(e) => setMotivo(e.target.value)}
                      placeholder="Ex: valor acima da FIPE para o ano/KM informados"
                      className="flex min-h-[80px] w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring mb-3"
                    />
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setRecusandoId(null);
                          setMotivo("");
                        }}
                      >
                        Cancelar
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => confirmarRecusa(v.id)}
                      >
                        <X className="h-4 w-4" />
                        Confirmar recusa
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="border-t border-border bg-input/20 flex justify-end gap-2 p-3">
                    <Button
                      variant="subtle"
                      size="sm"
                      onClick={() => setRecusandoId(v.id)}
                    >
                      <X className="h-4 w-4" />
                      Recusar
                    </Button>
                    <Button
                      variant="success"
                      size="sm"
                      onClick={() => aprovar(v.id)}
                    >
                      <Check className="h-4 w-4" />
                      Aprovar e publicar
                    </Button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
