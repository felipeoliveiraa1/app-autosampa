"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { useData } from "@/context/data-context";
import { VeiculoCard } from "@/components/veiculo-card";
import { Input, Select } from "@/components/ui/input";
import { Empty } from "@/components/ui/empty";

export default function VeiculosPage() {
  const { veiculos } = useData();
  const [query, setQuery] = useState("");
  const [ordenacao, setOrdenacao] = useState<"recentes" | "menor" | "maior" | "fipe">(
    "recentes",
  );

  const publicados = useMemo(
    () => veiculos.filter((v) => v.status === "publicado"),
    [veiculos],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = q
      ? publicados.filter((v) =>
          `${v.marca} ${v.modelo} ${v.versao} ${v.localizacao}`
            .toLowerCase()
            .includes(q),
        )
      : publicados;
    const sorted = [...base];
    switch (ordenacao) {
      case "menor":
        sorted.sort((a, b) => a.valor - b.valor);
        break;
      case "maior":
        sorted.sort((a, b) => b.valor - a.valor);
        break;
      case "fipe":
        sorted.sort(
          (a, b) =>
            (b.valorFipe - b.valor) / b.valorFipe -
            (a.valorFipe - a.valor) / a.valorFipe,
        );
        break;
      default:
        sorted.sort(
          (a, b) =>
            new Date(b.criadoEm).getTime() - new Date(a.criadoEm).getTime(),
        );
    }
    return sorted;
  }, [publicados, query, ordenacao]);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Veículos em destaque
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {publicados.length} ofertas curadas pela equipe AutoSampa
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por marca, modelo ou cidade"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="relative sm:w-56">
          <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Select
            value={ordenacao}
            onChange={(e) =>
              setOrdenacao(e.target.value as typeof ordenacao)
            }
            className="pl-9"
          >
            <option value="recentes">Mais recentes</option>
            <option value="fipe">Maior desconto FIPE</option>
            <option value="menor">Menor preço</option>
            <option value="maior">Maior preço</option>
          </Select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <Empty
          icon={<Search className="h-5 w-5" />}
          title="Nenhum veículo encontrado"
          description="Tente ajustar sua busca ou volte mais tarde — novos carros são publicados toda semana."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((v) => (
            <VeiculoCard key={v.id} veiculo={v} />
          ))}
        </div>
      )}
    </div>
  );
}
