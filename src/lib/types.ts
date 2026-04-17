export type Role = "admin" | "cliente";

export type PlanoAssinatura = "mensal" | "vitalicio";

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  whatsapp: string;
  role: Role;
  assinatura: {
    ativo: boolean;
    plano: PlanoAssinatura | null;
    vencimento: string | null;
  };
}

export type VeiculoStatus = "publicado" | "pendente" | "recusado";
export type VeiculoOrigem = "admin" | "cliente";
export type Cambio = "manual" | "automatico";
export type Combustivel = "flex" | "gasolina" | "diesel" | "hibrido" | "eletrico";

export interface Veiculo {
  id: string;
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
  fotos: string[];
  descricao: string;
  status: VeiculoStatus;
  origem: VeiculoOrigem;
  criadoEm: string;
  autorId: string;
  motivoRecusa?: string;
}
