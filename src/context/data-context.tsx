"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Veiculo } from "@/lib/types";
import { VEICULOS } from "@/data/veiculos";

interface DataContextValue {
  veiculos: Veiculo[];
  addVeiculo: (
    v: Omit<Veiculo, "id" | "criadoEm" | "status"> & { status?: Veiculo["status"] },
  ) => Veiculo;
  updateVeiculo: (id: string, patch: Partial<Veiculo>) => void;
  removeVeiculo: (id: string) => void;
  resetMock: () => void;
}

const DataContext = createContext<DataContextValue | null>(null);
const STORAGE_KEY = "autosampa:veiculos-v1";

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [veiculos, setVeiculos] = useState<Veiculo[]>(VEICULOS);

  // Hidratação única do localStorage após mount do cliente.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setVeiculos(JSON.parse(raw));
    } catch {}
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const persist = useCallback((next: Veiculo[]) => {
    setVeiculos(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  }, []);

  const addVeiculo: DataContextValue["addVeiculo"] = useCallback(
    (v) => {
      const novo: Veiculo = {
        ...v,
        id: `v-${Math.random().toString(36).slice(2, 8)}`,
        criadoEm: new Date().toISOString(),
        status: v.status ?? "pendente",
      };
      setVeiculos((prev) => {
        const next = [novo, ...prev];
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {}
        return next;
      });
      return novo;
    },
    [],
  );

  const updateVeiculo = useCallback(
    (id: string, patch: Partial<Veiculo>) => {
      setVeiculos((prev) => {
        const next = prev.map((v) => (v.id === id ? { ...v, ...patch } : v));
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {}
        return next;
      });
    },
    [],
  );

  const removeVeiculo = useCallback((id: string) => {
    setVeiculos((prev) => {
      const next = prev.filter((v) => v.id !== id);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const resetMock = useCallback(() => {
    persist(VEICULOS);
  }, [persist]);

  const value = useMemo<DataContextValue>(
    () => ({ veiculos, addVeiculo, updateVeiculo, removeVeiculo, resetMock }),
    [veiculos, addVeiculo, updateVeiculo, removeVeiculo, resetMock],
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
}
