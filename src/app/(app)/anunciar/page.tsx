"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CheckCircle2, Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { useAuth } from "@/context/auth-context";
import { useData } from "@/context/data-context";
import type { Cambio, Combustivel } from "@/lib/types";

const placeholderFoto =
  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1600&q=80";

export default function AnunciarPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { addVeiculo } = useData();
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    marca: "",
    modelo: "",
    versao: "",
    ano: new Date().getFullYear() - 3,
    km: 0,
    valor: 0,
    valorFipe: 0,
    localizacao: "",
    cor: "",
    combustivel: "flex" as Combustivel,
    cambio: "automatico" as Cambio,
    descricao: "",
  });

  const update = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 600));
    addVeiculo({
      ...form,
      fotos: [placeholderFoto],
      autorId: user.id,
      origem: "cliente",
      status: "pendente",
    });
    setSubmitting(false);
    setSent(true);
  };

  if (sent) {
    return (
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-10">
        <div className="rounded-2xl border border-success/40 bg-success/10 p-8 text-center">
          <div className="mx-auto mb-4 h-14 w-14 grid place-items-center rounded-full bg-success/20 text-[#4ade80]">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-bold">Anúncio enviado!</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Seu veículo foi enviado para aprovação da equipe AutoSampa. Assim
            que for aprovado, aparecerá na vitrine para todos os assinantes.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-2 justify-center">
            <Button onClick={() => router.push("/minhas-ofertas")}>
              Ver minhas ofertas
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setSent(false);
                setForm({
                  marca: "",
                  modelo: "",
                  versao: "",
                  ano: new Date().getFullYear() - 3,
                  km: 0,
                  valor: 0,
                  valorFipe: 0,
                  localizacao: "",
                  cor: "",
                  combustivel: "flex",
                  cambio: "automatico",
                  descricao: "",
                });
              }}
            >
              Enviar outro
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6">
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 mb-2 text-xs text-primary font-medium">
          <Megaphone className="h-4 w-4" />
          Novo anúncio
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Anuncie seu veículo
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Preencha os dados. Nossa equipe revisa antes de publicar na comunidade.
        </p>
      </div>

      <form
        onSubmit={onSubmit}
        className="rounded-2xl border border-border bg-card p-5 space-y-4"
      >
        <Row>
          <Field label="Marca" required>
            <Input
              value={form.marca}
              onChange={(e) => update("marca", e.target.value)}
              required
              placeholder="Honda"
            />
          </Field>
          <Field label="Modelo" required>
            <Input
              value={form.modelo}
              onChange={(e) => update("modelo", e.target.value)}
              required
              placeholder="Civic"
            />
          </Field>
        </Row>
        <Field label="Versão">
          <Input
            value={form.versao}
            onChange={(e) => update("versao", e.target.value)}
            placeholder="EXL 2.0 Flex"
          />
        </Field>
        <Row>
          <Field label="Ano" required>
            <Input
              type="number"
              value={form.ano}
              onChange={(e) => update("ano", Number(e.target.value))}
              min={1990}
              max={new Date().getFullYear()}
              required
            />
          </Field>
          <Field label="Quilometragem" required>
            <Input
              type="number"
              value={form.km || ""}
              onChange={(e) => update("km", Number(e.target.value))}
              required
              placeholder="45000"
            />
          </Field>
        </Row>
        <Row>
          <Field label="Valor pedido (R$)" required>
            <Input
              type="number"
              value={form.valor || ""}
              onChange={(e) => update("valor", Number(e.target.value))}
              required
              placeholder="120000"
            />
          </Field>
          <Field label="Valor FIPE (R$)">
            <Input
              type="number"
              value={form.valorFipe || ""}
              onChange={(e) => update("valorFipe", Number(e.target.value))}
              placeholder="135000"
            />
          </Field>
        </Row>
        <Row>
          <Field label="Cor">
            <Input
              value={form.cor}
              onChange={(e) => update("cor", e.target.value)}
              placeholder="Preto"
            />
          </Field>
          <Field label="Localização" required>
            <Input
              value={form.localizacao}
              onChange={(e) => update("localizacao", e.target.value)}
              required
              placeholder="São Paulo - SP"
            />
          </Field>
        </Row>
        <Row>
          <Field label="Combustível">
            <Select
              value={form.combustivel}
              onChange={(e) =>
                update("combustivel", e.target.value as Combustivel)
              }
            >
              <option value="flex">Flex</option>
              <option value="gasolina">Gasolina</option>
              <option value="diesel">Diesel</option>
              <option value="hibrido">Híbrido</option>
              <option value="eletrico">Elétrico</option>
            </Select>
          </Field>
          <Field label="Câmbio">
            <Select
              value={form.cambio}
              onChange={(e) => update("cambio", e.target.value as Cambio)}
            >
              <option value="automatico">Automático</option>
              <option value="manual">Manual</option>
            </Select>
          </Field>
        </Row>
        <Field label="Descrição">
          <Textarea
            value={form.descricao}
            onChange={(e) => update("descricao", e.target.value)}
            placeholder="Único dono, revisões em concessionária, laudo aprovado..."
            rows={4}
          />
        </Field>

        <div className="flex items-center justify-between pt-2">
          <p className="text-xs text-muted-foreground">
            Demo: fotos são geradas automaticamente.
          </p>
          <Button type="submit" disabled={submitting}>
            {submitting ? "Enviando..." : "Enviar para aprovação"}
          </Button>
        </div>
      </form>
    </div>
  );
}

function Row({ children }: { children: React.ReactNode }) {
  return <div className="grid sm:grid-cols-2 gap-4">{children}</div>;
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label>
        {label}
        {required && <span className="text-primary"> *</span>}
      </Label>
      {children}
    </div>
  );
}
