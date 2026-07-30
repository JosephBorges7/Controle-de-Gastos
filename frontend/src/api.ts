import type { NovaPessoa, NovaTransacao, Pessoa, TotaisData, Transacao } from './types';

// URL base da API lida do arquivo .env (VITE_API_URL)
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5204/api';

// Utilitário interno: verifica response.ok e lança erro legível em caso de falha
async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorText = await response.text().catch(() => `HTTP ${response.status}`);
    throw new Error(errorText || `Erro ${response.status}`);
  }
  return response.json() as Promise<T>;
}

// ---------------------------------------------------------------------------

export const fetchTotais = async (): Promise<TotaisData> => {
  const response = await fetch(`${API_URL}/totais`);
  return handleResponse<TotaisData>(response);
};

export const fetchPessoas = async (): Promise<Pessoa[]> => {
  const response = await fetch(`${API_URL}/pessoas`);
  return handleResponse<Pessoa[]>(response);
};

export const createPessoa = async (pessoa: NovaPessoa): Promise<Pessoa> => {
  const response = await fetch(`${API_URL}/pessoas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(pessoa),
  });
  return handleResponse<Pessoa>(response);
};

export const deletePessoa = async (id: number): Promise<boolean> => {
  const response = await fetch(`${API_URL}/pessoas/${id}`, { method: 'DELETE' });
  if (!response.ok) {
    throw new Error(`Falha ao deletar pessoa: HTTP ${response.status}`);
  }
  return true;
};

export const fetchTransacoes = async (): Promise<Transacao[]> => {
  const response = await fetch(`${API_URL}/transacoes`);
  return handleResponse<Transacao[]>(response);
};

export const createTransacao = async (transacao: NovaTransacao): Promise<Transacao> => {
  const response = await fetch(`${API_URL}/transacoes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(transacao),
  });
  return handleResponse<Transacao>(response);
};
