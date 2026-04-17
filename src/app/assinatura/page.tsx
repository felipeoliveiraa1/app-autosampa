"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Check, Crown, Sparkles, ShieldCheck, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { cn } from "@/lib/utils";

const BENEFITS = [
  "Acesso a todos os veículos abaixo da FIPE",
  "Notificações dos novos anúncios em primeira mão",
  "Suporte personalizado por WhatsApp",
  "Possibilidade de anunciar seu próprio carro",
  "Comunidade com +3.500 membros ativos",
];

export default function AssinaturaPage() {
  const router = useRouter();
  const { user, activateSubscription, logout } = useAuth();
  const [selected, setSelected] = useState<"mensal" | "vitalicio">("vitalicio");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) router.replace("/login");
  }, [user, router]);

  if (!user) return null;

  const handleSubscribe = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    activateSubscription(selected);
    router.replace("/veiculos");
  };

  return (
    <div className="relative min-h-screen bg-black px-5 py-8 sm:py-12">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_0%,rgba(220,38,38,0.15)_0%,rgba(0,0,0,0)_60%)]"
      />
      <div className="relative z-10 mx-auto max-w-3xl">
        <header className="flex items-center justify-between mb-8">
          <Image
            src="/logo-horizontal.webp"
            alt="AutoSampa"
            width={160}
            height={80}
            className="w-32 h-auto"
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              logout();
              router.replace("/login");
            }}
          >
            <LogOut className="h-4 w-4" />
            Sair
          </Button>
        </header>

        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            Acesso exclusivo para membros
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Assine e entre para a comunidade
          </h1>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
            Olá, <span className="text-foreground font-medium">{user.nome}</span>.
            Sua conta não tem assinatura ativa. Escolha o plano para liberar o
            acesso aos veículos.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 mb-6">
          <PlanoCard
            plano="mensal"
            selected={selected === "mensal"}
            onSelect={() => setSelected("mensal")}
            title="Plano Mensal"
            price="R$ 89,90"
            priceSuffix="/mês"
            description="Flexibilidade total. Cancele quando quiser."
          />
          <PlanoCard
            plano="vitalicio"
            selected={selected === "vitalicio"}
            onSelect={() => setSelected("vitalicio")}
            title="Plano Vitalício"
            price="R$ 797"
            priceSuffix="uma vez"
            description="Melhor custo-benefício. Acesso permanente."
            highlight
          />
        </div>

        <div className="rounded-xl border border-border bg-card/60 p-5 mb-6">
          <h2 className="text-sm font-semibold flex items-center gap-2 mb-3">
            <ShieldCheck className="h-4 w-4 text-primary" />
            O que está incluso
          </h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {BENEFITS.map((b) => (
              <li key={b} className="flex items-start gap-2 text-sm">
                <Check className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                <span className="text-muted-foreground">{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <Button
          size="lg"
          full
          disabled={loading}
          onClick={handleSubscribe}
          className="text-base"
        >
          {loading
            ? "Ativando acesso..."
            : `Assinar ${selected === "mensal" ? "Plano Mensal" : "Plano Vitalício"}`}
        </Button>
        <p className="mt-3 text-center text-xs text-muted-foreground">
          Demonstração: nenhum pagamento real é processado.
        </p>
      </div>
    </div>
  );
}

function PlanoCard({
  plano,
  title,
  price,
  priceSuffix,
  description,
  highlight,
  selected,
  onSelect,
}: {
  plano: "mensal" | "vitalicio";
  title: string;
  price: string;
  priceSuffix: string;
  description: string;
  highlight?: boolean;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "relative text-left rounded-2xl border bg-card p-5 transition-all",
        selected
          ? "border-primary ring-2 ring-primary/40 shadow-xl shadow-primary/10"
          : "border-border hover:border-primary/40",
      )}
    >
      {highlight && (
        <span className="absolute -top-2.5 right-4 inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
          <Crown className="h-3 w-3" /> Mais escolhido
        </span>
      )}
      <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider">
        {plano === "vitalicio" ? (
          <Crown className="h-3.5 w-3.5" />
        ) : (
          <Sparkles className="h-3.5 w-3.5" />
        )}
        {plano === "vitalicio" ? "Único pagamento" : "Recorrente"}
      </div>
      <h3 className="mt-2 text-xl font-bold">{title}</h3>
      <div className="mt-2 flex items-baseline gap-1.5">
        <span className="text-3xl font-bold">{price}</span>
        <span className="text-sm text-muted-foreground">{priceSuffix}</span>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      <div
        className={cn(
          "mt-4 inline-flex items-center gap-1.5 text-xs font-medium",
          selected ? "text-primary" : "text-muted-foreground",
        )}
      >
        <span
          className={cn(
            "h-3.5 w-3.5 rounded-full border-2",
            selected ? "border-primary bg-primary" : "border-border",
          )}
        />
        {selected ? "Selecionado" : "Selecionar"}
      </div>
    </button>
  );
}
