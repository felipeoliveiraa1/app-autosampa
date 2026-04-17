"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  Calendar,
  Car,
  Fuel,
  Gauge,
  MapPin,
  Palette,
  PhoneCall,
  Settings,
  TrendingDown,
} from "lucide-react";
import { useData } from "@/context/data-context";
import { formatBRL, formatKm, percentBelowFipe } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Empty } from "@/components/ui/empty";

export default function VeiculoDetalhePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { veiculos } = useData();
  const veiculo = veiculos.find((v) => v.id === params.id);
  const [ativo, setAtivo] = useState(0);

  if (!veiculo) {
    return (
      <div className="p-6 max-w-3xl mx-auto">
        <Empty
          icon={<Car className="h-5 w-5" />}
          title="Veículo não encontrado"
          description="Este anúncio pode ter sido removido ou o link está incorreto."
          action={
            <Link href="/veiculos">
              <Button variant="outline">Voltar para a lista</Button>
            </Link>
          }
        />
      </div>
    );
  }

  const pct = percentBelowFipe(veiculo.valor, veiculo.valorFipe);
  const whatsappHref = `https://wa.me/5511999990000?text=${encodeURIComponent(
    `Olá! Tenho interesse no ${veiculo.marca} ${veiculo.modelo} ${veiculo.versao} (${veiculo.ano}) anunciado no app AutoSampa.`,
  )}`;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <button
        onClick={() => router.back()}
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar
      </button>

      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 space-y-3">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-muted">
            <Image
              src={veiculo.fotos[ativo]}
              alt={`${veiculo.marca} ${veiculo.modelo}`}
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover"
              priority
            />
            {pct >= 3 && (
              <Badge
                variant="primary"
                className="absolute left-3 top-3 shadow-lg shadow-primary/30"
              >
                <TrendingDown className="h-3.5 w-3.5" />
                {pct}% abaixo da FIPE
              </Badge>
            )}
          </div>
          {veiculo.fotos.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {veiculo.fotos.map((f, i) => (
                <button
                  key={f}
                  onClick={() => setAtivo(i)}
                  className={`relative h-20 w-28 shrink-0 overflow-hidden rounded-lg border transition ${
                    i === ativo
                      ? "border-primary ring-2 ring-primary/40"
                      : "border-border opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image src={f} alt="" fill sizes="120px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-border bg-card p-5 sticky top-4">
            <h1 className="text-2xl font-bold tracking-tight">
              {veiculo.marca} {veiculo.modelo}
            </h1>
            <p className="text-sm text-muted-foreground">
              {veiculo.versao} · {veiculo.ano}
            </p>

            <div className="mt-4 pb-4 border-b border-border">
              <p className="text-3xl font-bold text-primary">
                {formatBRL(veiculo.valor)}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                FIPE{" "}
                <span className="line-through">
                  {formatBRL(veiculo.valorFipe)}
                </span>{" "}
                {pct > 0 && (
                  <span className="text-[#4ade80] font-medium">
                    · você economiza {formatBRL(veiculo.valorFipe - veiculo.valor)}
                  </span>
                )}
              </p>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <Spec icon={<Calendar className="h-4 w-4" />} label="Ano" value={String(veiculo.ano)} />
              <Spec icon={<Gauge className="h-4 w-4" />} label="KM" value={formatKm(veiculo.km)} />
              <Spec
                icon={<Settings className="h-4 w-4" />}
                label="Câmbio"
                value={veiculo.cambio === "automatico" ? "Automático" : "Manual"}
              />
              <Spec
                icon={<Fuel className="h-4 w-4" />}
                label="Combustível"
                value={capitalize(veiculo.combustivel)}
              />
              <Spec icon={<Palette className="h-4 w-4" />} label="Cor" value={veiculo.cor} />
              <Spec icon={<MapPin className="h-4 w-4" />} label="Local" value={veiculo.localizacao} />
            </dl>

            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="block mt-5">
              <Button full size="lg" className="bg-[#25D366] hover:bg-[#1DA851] text-white shadow-lg shadow-[#25D366]/20">
                <PhoneCall className="h-4 w-4" />
                Falar no WhatsApp
              </Button>
            </a>
            <p className="mt-2 text-center text-[11px] text-muted-foreground">
              Atendimento via time AutoSampa
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-border bg-card p-5">
            <h2 className="text-sm font-semibold mb-2">Descrição</h2>
            <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
              {veiculo.descricao}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Spec({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-input/50 p-2.5">
      <dt className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-muted-foreground">
        {icon}
        {label}
      </dt>
      <dd className="mt-0.5 text-sm font-medium">{value}</dd>
    </div>
  );
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
