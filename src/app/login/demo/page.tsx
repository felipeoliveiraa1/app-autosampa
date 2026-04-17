"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ShieldCheck,
  UserCog,
  UserRound,
  UserX,
} from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { useEffect } from "react";

const DEMO_ACCOUNTS: {
  id: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  route: (role: "admin" | "cliente" | "visitante") => string;
}[] = [
  {
    id: "u-admin",
    label: "Entrar como Administrador",
    description: "Publica carros, aprova anúncios, vê assinantes",
    icon: <UserCog className="h-5 w-5" />,
    route: () => "/admin",
  },
  {
    id: "u-cliente-1",
    label: "Entrar como Assinante",
    description: "Plano Mensal ativo — vê todos os veículos",
    icon: <UserRound className="h-5 w-5" />,
    route: () => "/veiculos",
  },
  {
    id: "u-visitante",
    label: "Entrar como Visitante (sem plano)",
    description: "Acesso bloqueado — vê a paywall",
    icon: <UserX className="h-5 w-5" />,
    route: () => "/assinatura",
  },
];

export default function LoginDemoPage() {
  const router = useRouter();
  const { loginAs, user } = useAuth();

  useEffect(() => {
    if (!user) return;
    if (user.role === "admin") router.replace("/admin");
    else if (!user.assinatura.ativo) router.replace("/assinatura");
    else router.replace("/veiculos");
  }, [user, router]);

  const enter = (id: string, to: string) => {
    loginAs(id);
    router.replace(to);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center px-5 py-10 bg-black overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(80%_50%_at_50%_0%,rgba(220,38,38,0.18)_0%,rgba(0,0,0,0)_60%)]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-40 bg-[radial-gradient(60%_60%_at_50%_100%,rgba(220,38,38,0.12)_0%,rgba(0,0,0,0)_70%)]"
      />

      <Link
        href="/login"
        aria-label="Voltar ao login"
        className="absolute top-5 left-5 z-20 grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 backdrop-blur hover:bg-white/10 hover:border-primary/50 text-muted-foreground hover:text-white transition-all"
      >
        <ArrowLeft className="h-4 w-4" />
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="mb-8 flex flex-col items-center">
          <div
            className="relative h-[33px] w-[130px] overflow-hidden"
            style={{
              filter: "drop-shadow(0 0 14px rgba(220,38,38,0.18))",
            }}
          >
            <Image
              src="/logo-vertical.png"
              alt=""
              width={1080}
              height={1920}
              priority
              className="absolute left-1/2 -translate-x-1/2"
              style={{ width: "130px", height: "auto", top: "-81px" }}
            />
          </div>

          <h1 className="mt-2.5 text-2xl text-white tracking-tight leading-none">
            <span className="font-black">AUTO</span>
            <span className="font-light">SAMPA</span>
          </h1>
          <p className="mt-1.5 text-[8px] font-light uppercase tracking-[0.4em] text-white/70">
            Intermediação
          </p>

          <p className="mt-5 text-center text-sm text-muted-foreground max-w-xs">
            Acesso prioritário a veículos{" "}
            <span className="text-primary font-semibold">abaixo da FIPE</span>.
            Apenas membros da comunidade AutoSampa.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card/70 backdrop-blur-sm p-5 shadow-2xl shadow-primary/5">
          <div className="flex items-center gap-2 mb-4">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <h1 className="text-sm font-medium">Demonstração do MVP</h1>
          </div>
          <p className="text-xs text-muted-foreground mb-5">
            Escolha um perfil para entrar. Os dados são fictícios e ficam
            salvos no seu dispositivo.
          </p>

          <div className="flex flex-col gap-2.5">
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.id}
                onClick={() => enter(acc.id, acc.route("cliente"))}
                className="group flex items-center gap-3 rounded-xl border border-border bg-input hover:bg-muted hover:border-primary/50 transition-all p-3.5 text-left"
              >
                <span className="shrink-0 h-10 w-10 grid place-items-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  {acc.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold">
                    {acc.label}
                  </span>
                  <span className="block text-xs text-muted-foreground truncate">
                    {acc.description}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground/70">
          © AutoSampa Intermediação · Desde 2014
        </p>
      </motion.div>
    </div>
  );
}
