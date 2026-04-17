import type { Usuario } from "@/lib/types";

export const USERS: Usuario[] = [
  {
    id: "u-admin",
    nome: "Equipe AutoSampa",
    email: "admin@autosampa.com.br",
    whatsapp: "(11) 99999-0000",
    role: "admin",
    assinatura: { ativo: true, plano: "vitalicio", vencimento: null },
  },
  {
    id: "u-cliente-1",
    nome: "Ricardo Almeida",
    email: "ricardo@cliente.com",
    whatsapp: "(11) 98765-4321",
    role: "cliente",
    assinatura: {
      ativo: true,
      plano: "mensal",
      vencimento: "2026-05-14T00:00:00.000Z",
    },
  },
  {
    id: "u-visitante",
    nome: "Marcos Silva",
    email: "visitante@cliente.com",
    whatsapp: "(11) 91234-5678",
    role: "cliente",
    assinatura: { ativo: false, plano: null, vencimento: null },
  },
  {
    id: "u-cliente-2",
    nome: "Juliana Ferreira",
    email: "juliana@cliente.com",
    whatsapp: "(11) 99876-1122",
    role: "cliente",
    assinatura: {
      ativo: true,
      plano: "vitalicio",
      vencimento: null,
    },
  },
  {
    id: "u-cliente-3",
    nome: "Fernando Costa",
    email: "fernando@cliente.com",
    whatsapp: "(11) 97654-2211",
    role: "cliente",
    assinatura: {
      ativo: false,
      plano: null,
      vencimento: null,
    },
  },
];
