"use client";

import { useRouter } from "next/navigation";
import {
  Crown,
  LogOut,
  Mail,
  MessageCircle,
  Sparkles,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { formatDate } from "@/lib/utils";

export default function PerfilPage() {
  const router = useRouter();
  const { user, logout } = useAuth();

  if (!user) return null;

  const plano = user.assinatura.plano;
  const ativo = user.assinatura.ativo;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 space-y-4">
      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
        Meu perfil
      </h1>

      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 shrink-0 grid place-items-center rounded-full bg-primary/15 text-primary text-xl font-semibold">
            {user.nome
              .split(" ")
              .map((s) => s[0])
              .slice(0, 2)
              .join("")}
          </div>
          <div className="min-w-0">
            <p className="text-lg font-semibold truncate">{user.nome}</p>
            <p className="text-sm text-muted-foreground inline-flex items-center gap-1.5">
              <UserRound className="h-3.5 w-3.5" />
              Cliente
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-5">
        <h2 className="text-sm font-semibold mb-3">Contato</h2>
        <ul className="space-y-2.5 text-sm">
          <li className="flex items-center gap-2.5">
            <Mail className="h-4 w-4 text-muted-foreground" />
            {user.email}
          </li>
          <li className="flex items-center gap-2.5">
            <MessageCircle className="h-4 w-4 text-muted-foreground" />
            {user.whatsapp}
          </li>
        </ul>
      </div>

      <div className="rounded-2xl border border-border bg-card p-5">
        <h2 className="text-sm font-semibold mb-3">Assinatura</h2>
        {ativo ? (
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 grid place-items-center rounded-full bg-primary/15 text-primary">
              {plano === "vitalicio" ? (
                <Crown className="h-5 w-5" />
              ) : (
                <Sparkles className="h-5 w-5" />
              )}
            </div>
            <div>
              <p className="font-medium">
                Plano {plano === "vitalicio" ? "Vitalício" : "Mensal"} · Ativo
              </p>
              <p className="text-sm text-muted-foreground">
                {plano === "vitalicio"
                  ? "Acesso permanente — sem data de renovação."
                  : user.assinatura.vencimento
                    ? `Próximo vencimento em ${formatDate(user.assinatura.vencimento)}`
                    : "Renovação automática"}
              </p>
            </div>
          </div>
        ) : (
          <div>
            <p className="text-sm text-muted-foreground">
              Você não tem uma assinatura ativa.
            </p>
            <Button
              size="sm"
              className="mt-3"
              onClick={() => router.push("/assinatura")}
            >
              Ver planos
            </Button>
          </div>
        )}
      </div>

      <Button
        variant="outline"
        full
        onClick={() => {
          logout();
          router.replace("/login");
        }}
      >
        <LogOut className="h-4 w-4" />
        Sair da conta
      </Button>
    </div>
  );
}
