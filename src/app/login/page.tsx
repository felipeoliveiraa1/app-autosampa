"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Lock, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/auth-context";

export default function LoginPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (!user) return;
    if (user.role === "admin") router.replace("/admin");
    else if (!user.assinatura.ativo) router.replace("/assinatura");
    else router.replace("/veiculos");
  }, [user, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/login/demo");
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center px-5 py-8 bg-black overflow-hidden">
      {/* Grid sutil */}
      <div aria-hidden className="absolute inset-0 bg-grid opacity-55" />

      {/* Gradientes radiais sutis */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(70%_40%_at_50%_0%,rgba(220,38,38,0.09)_0%,rgba(0,0,0,0)_60%)]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-64 bg-[radial-gradient(60%_60%_at_50%_100%,rgba(220,38,38,0.12)_0%,rgba(0,0,0,0)_70%)]"
      />

      {/* Blobs animados */}
      <div
        aria-hidden
        className="blob"
        style={{
          width: 340,
          height: 340,
          top: -80,
          left: -100,
          background:
            "radial-gradient(circle, rgba(220,38,38,0.3), transparent 70%)",
          opacity: 0.55,
        }}
      />
      <div
        aria-hidden
        className="blob"
        style={{
          width: 420,
          height: 420,
          bottom: -140,
          right: -140,
          background:
            "radial-gradient(circle, rgba(185,28,28,0.25), transparent 70%)",
          animationDelay: "-4s",
          opacity: 0.55,
        }}
      />
      <div
        aria-hidden
        className="blob"
        style={{
          width: 260,
          height: 260,
          top: "40%",
          right: -80,
          background:
            "radial-gradient(circle, rgba(239,68,68,0.2), transparent 70%)",
          animationDelay: "-8s",
          opacity: 0.55,
        }}
      />

      {/* Linha horizontal laser no topo */}
      <div
        aria-hidden
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-1/2 bg-linear-to-r from-transparent via-primary/55 to-transparent"
      />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative z-10 w-full max-w-sm"
      >
        {/* Logo: carro vermelho + texto branco */}
        <div className="mb-6 flex flex-col items-center">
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
        </div>

        {/* Form card com borda neon animada */}
        <form
          onSubmit={handleSubmit}
          className="neon-border relative rounded-2xl bg-white/3 backdrop-blur-2xl p-6 space-y-5 shadow-[0_0_60px_-15px_rgba(220,38,38,0.3)]"
        >
          {/* Glow interno no topo */}
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/80 to-transparent"
          />

          <div>
            <label className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground mb-2 block">
              E-mail
            </label>
            <div className="relative group">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors pointer-events-none z-10" />
              <Input
                type="email"
                placeholder="voce@exemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-9 input-glow bg-black/50 border-white/10 h-12"
                required
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                Senha
              </label>
              <button
                type="button"
                className="text-[11px] text-muted-foreground hover:text-primary transition-colors"
              >
                Esqueci
              </button>
            </div>
            <div className="relative group">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors pointer-events-none z-10" />
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-9 input-glow bg-black/50 border-white/10 h-12"
                required
              />
            </div>
          </div>

          <Button
            type="submit"
            full
            size="lg"
            className="btn-shimmer relative mt-2 bg-gradient-to-b from-primary to-primary-hover shadow-[0_0_30px_-5px_rgba(220,38,38,0.75),inset_0_1px_0_0_rgba(255,255,255,0.15)] hover:shadow-[0_0_45px_-5px_rgba(220,38,38,0.95),inset_0_1px_0_0_rgba(255,255,255,0.2)] hover:from-primary hover:to-primary font-semibold"
          >
            <span className="relative z-10 inline-flex items-center gap-2">
              Entrar
              <ArrowRight className="h-4 w-4" />
            </span>
          </Button>
        </form>

        <p className="mt-8 text-center text-xs text-muted-foreground/70">
          © AutoSampa Intermediação · Desde 2014
        </p>
      </motion.div>
    </div>
  );
}
