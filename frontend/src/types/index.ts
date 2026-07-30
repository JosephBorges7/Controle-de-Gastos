// =====================================================
//  Tipos centralizados que espelham os modelos da API
// =====================================================

export interface Pessoa {
  id: number;
  nome: string;
  idade: number;
}

export interface Transacao {
  id: number;
  descricao: string;
  valor: number;
  tipo: 0 | 1; // 0 = Despesa, 1 = Receita
  pessoaId: number;
  pessoa?: Pessoa;
}

export interface TotalPessoa {
  id: number;
  nome: string;
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
}

export interface TotaisData {
  pessoas: TotalPessoa[];
  totalReceitasGeral: number;
  totalDespesasGeral: number;
  saldoLiquidoGeral: number;
}

// Payload para criar uma nova Pessoa (sem Id)
export type NovaPessoa = Omit<Pessoa, 'id'>;

// Payload para criar uma nova Transação (sem Id e sem pessoa navegacional)
export type NovaTransacao = Omit<Transacao, 'id' | 'pessoa'>;
