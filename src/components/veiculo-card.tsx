"use client";

import Image from "next/image";
import Link from "next/link";
import { Gauge, MapPin, TrendingDown } from "lucide-react";
import type { Veiculo } from "@/lib/types";
import { formatBRL, formatKm, percentBelowFipe } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export function VeiculoCard({ veiculo }: { veiculo: Veiculo }) {
  const pct = percentBelowFipe(veiculo.valor, veiculo.valorFipe);
  const cover = veiculo.fotos[0];
  return (
    <Link
      href={`/veiculos/${veiculo.id}`}
      className="group block overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5"
    >
      <div className="relative aspect-[16/10] w-full bg-muted overflow-hidden">
        {cover ? (
          <Image
            src={cover}
            alt={`${veiculo.marca} ${veiculo.modelo}`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full w-full place-items-center text-muted-foreground">
            Sem foto
          </div>
        )}
        {pct >= 3 && (
          <Badge
            variant="primary"
            className="absolute left-3 top-3 shadow-lg shadow-primary/30 text-xs"
          >
            <TrendingDown className="h-3.5 w-3.5" />
            {pct}% abaixo da FIPE
          </Badge>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-semibold truncate">
              {veiculo.marca} {veiculo.modelo}
            </h3>
            <p className="text-xs text-muted-foreground truncate">
              {veiculo.versao} · {veiculo.ano}
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-lg font-bold leading-none">
              {formatBRL(veiculo.valor)}
            </p>
            <p className="mt-0.5 text-[10px] text-muted-foreground line-through">
              FIPE {formatBRL(veiculo.valorFipe)}
            </p>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Gauge className="h-3.5 w-3.5" />
            {formatKm(veiculo.km)}
          </span>
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin className="h-3.5 w-3.5" />
            {veiculo.localizacao}
          </span>
        </div>
      </div>
    </Link>
  );
}
