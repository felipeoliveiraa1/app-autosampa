"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Car, Plus, Trash2 } from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { useData } from "@/context/data-context";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { formatBRL, formatKm, percentBelowFipe, timeAgo } from "@/lib/utils";
import type { Cambio, Combustivel } from "@/lib/types";

const STOCK_PHOTO =
  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1600&q=80";

export default function AdminVeiculosPage() {
  const { veiculos, addVeiculo, removeVeiculo } = useData();
  const { user } = useAuth();
  const [abrirForm, setAbrirForm] = useState(false);

  const publicados = useMemo(
    () =>
      veiculos
        .filter((v) => v.status === "publicado")
        .sort(
          (a, b) =>
            new Date(b.criadoEm).getTime() -
            new Date(a.criadoEm).getTime(),
        ),
    [veiculos],
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Veículos publicados
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {publicados.length} anúncios ativos na vitrine.
          </p>
        </div>
        <Button onClick={() => setAbrirForm((v) => !v)}>
          <Plus className="h-4 w-4" />
          {abrirForm ? "Fechar" : "Novo veículo"}
        </Button>
      </div>

      {abrirForm && user && (
        <NovoVeiculoForm
          onSave={(dados) => {
            addVeiculo({
              ...dados,
              fotos: [STOCK_PHOTO],
              autorId: user.id,
              origem: "admin",
              status: "publicado",
            });
            setAbrirForm(false);
          }}
          onCancel={() => setAbrirForm(false)}
        />
      )}

      {publicados.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card/40 p-10 text-center">
          <Car className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
          <p className="text-sm">Nenhum veículo publicado ainda.</p>
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-card overflow-hidden">
          <ul className="divide-y divide-border">
            {publicados.map((v) => {
              const pct = percentBelowFipe(v.valor, v.valorFipe);
              return (
                <li key={v.id} className="flex gap-3 p-3 items-center">
                  <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-muted">
                    {v.fotos[0] && (
                      <Image
                        src={v.fotos[0]}
                        alt=""
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium truncate">
                      {v.marca} {v.modelo} · {v.ano}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {formatKm(v.km)} · {v.localizacao}
                    </p>
                    <div className="mt-1 flex items-center gap-2 text-xs">
                      <span className="font-semibold">{formatBRL(v.valor)}</span>
                      {pct > 0 && (
                        <Badge variant="primary" className="text-[10px]">
                          {pct}% FIPE
                        </Badge>
                      )}
                      <span className="text-muted-foreground">
                        · {timeAgo(v.criadoEm)}
                      </span>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-muted-foreground hover:text-[#fca5a5]"
                    onClick={() => {
                      if (confirm(`Remover ${v.marca} ${v.modelo}?`))
                        removeVeiculo(v.id);
                    }}
                    aria-label="Remover"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

type NovoDados = {
  marca: string;
  modelo: string;
  versao: string;
  ano: number;
  km: number;
  valor: number;
  valorFipe: number;
  localizacao: string;
  cor: string;
  combustivel: Combustivel;
  cambio: Cambio;
  descricao: string;
};

function NovoVeiculoForm({
  onSave,
  onCancel,
}: {
  onSave: (d: NovoDados) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<NovoDados>({
    marca: "",
    modelo: "",
    versao: "",
    ano: new Date().getFullYear() - 2,
    km: 0,
    valor: 0,
    valorFipe: 0,
    localizacao: "",
    cor: "",
    combustivel: "flex",
    cambio: "automatico",
    descricao: "",
  });

  const update = <K extends keyof NovoDados>(k: K, v: NovoDados[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave(form);
      }}
      className="rounded-2xl border border-border bg-card p-5 mb-6 space-y-4"
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <Label>Marca *</Label>
          <Input required value={form.marca} onChange={(e) => update("marca", e.target.value)} />
        </div>
        <div>
          <Label>Modelo *</Label>
          <Input required value={form.modelo} onChange={(e) => update("modelo", e.target.value)} />
        </div>
      </div>
      <div>
        <Label>Versão</Label>
        <Input value={form.versao} onChange={(e) => update("versao", e.target.value)} />
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <Label>Ano *</Label>
          <Input type="number" required value={form.ano} onChange={(e) => update("ano", Number(e.target.value))} />
        </div>
        <div>
          <Label>KM *</Label>
          <Input type="number" required value={form.km || ""} onChange={(e) => update("km", Number(e.target.value))} />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <Label>Valor (R$) *</Label>
          <Input type="number" required value={form.valor || ""} onChange={(e) => update("valor", Number(e.target.value))} />
        </div>
        <div>
          <Label>FIPE (R$)</Label>
          <Input type="number" value={form.valorFipe || ""} onChange={(e) => update("valorFipe", Number(e.target.value))} />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <Label>Cor</Label>
          <Input value={form.cor} onChange={(e) => update("cor", e.target.value)} />
        </div>
        <div>
          <Label>Localização *</Label>
          <Input required value={form.localizacao} onChange={(e) => update("localizacao", e.target.value)} />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <Label>Combustível</Label>
          <Select value={form.combustivel} onChange={(e) => update("combustivel", e.target.value as Combustivel)}>
            <option value="flex">Flex</option>
            <option value="gasolina">Gasolina</option>
            <option value="diesel">Diesel</option>
            <option value="hibrido">Híbrido</option>
            <option value="eletrico">Elétrico</option>
          </Select>
        </div>
        <div>
          <Label>Câmbio</Label>
          <Select value={form.cambio} onChange={(e) => update("cambio", e.target.value as Cambio)}>
            <option value="automatico">Automático</option>
            <option value="manual">Manual</option>
          </Select>
        </div>
      </div>
      <div>
        <Label>Descrição</Label>
        <Textarea value={form.descricao} onChange={(e) => update("descricao", e.target.value)} rows={3} />
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit">Publicar</Button>
      </div>
    </form>
  );
}
