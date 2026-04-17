"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Usuario } from "@/lib/types";
import { USERS } from "@/data/users";

interface AuthContextValue {
  user: Usuario | null;
  loading: boolean;
  loginAs: (userId: string) => void;
  logout: () => void;
  activateSubscription: (plano: "mensal" | "vitalicio") => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const STORAGE_KEY = "autosampa:session-v1";
const USERS_KEY = "autosampa:users-v1";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<Usuario[]>(USERS);
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Hidratação única a partir do localStorage após o mount do cliente.
  // Manter SSR/CSR iguais no primeiro render evita mismatch de hydration.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const rawUsers = localStorage.getItem(USERS_KEY);
      if (rawUsers) setUsers(JSON.parse(rawUsers));
      const rawSession = localStorage.getItem(STORAGE_KEY);
      if (rawSession) setUserId(JSON.parse(rawSession));
    } catch {}
    setLoading(false);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const persistUsers = useCallback((next: Usuario[]) => {
    setUsers(next);
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(next));
    } catch {}
  }, []);

  const loginAs = useCallback((id: string) => {
    setUserId(id);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(id));
    } catch {}
  }, []);

  const logout = useCallback(() => {
    setUserId(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  }, []);

  const activateSubscription = useCallback(
    (plano: "mensal" | "vitalicio") => {
      if (!userId) return;
      const vencimento =
        plano === "mensal"
          ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
          : null;
      const next = users.map((u) =>
        u.id === userId
          ? { ...u, assinatura: { ativo: true, plano, vencimento } }
          : u,
      );
      persistUsers(next);
    },
    [userId, users, persistUsers],
  );

  const user = useMemo(
    () => users.find((u) => u.id === userId) ?? null,
    [users, userId],
  );

  const value = useMemo<AuthContextValue>(
    () => ({ user, loading, loginAs, logout, activateSubscription }),
    [user, loading, loginAs, logout, activateSubscription],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
