"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/context/auth-context";

export default function RootRedirect() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
    } else if (user.role === "admin") {
      router.replace("/admin");
    } else if (!user.assinatura.ativo) {
      router.replace("/assinatura");
    } else {
      router.replace("/veiculos");
    }
  }, [router, user, loading]);

  return <div className="min-h-screen bg-black" />;
}
