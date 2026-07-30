import { useEffect, useState } from 'react';
import { fetchTransacoes, fetchPessoas, createTransacao } from '../api';
import type { Transacao, Pessoa } from '../types';
import { formatBRL } from '../utils/format';
import '../styles/Transacoes.css';

// Constantes para o tipo de transação — evita "números mágicos" no código
const TIPO_DESPESA = 0 as const;
const TIPO_RECEITA = 1 as const;

export default function Transacoes() {
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);

  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [tipo, setTipo] = useState<string>('0'); // string para o <select>, convertido no envio
  const [pessoaId, setPessoaId] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadData = () => {
    fetchTransacoes().then(setTransacoes).catch(() => {});
    fetchPessoas().then(p => {
      setPessoas(p);
      if (p.length > 0 && !pessoaId) {
        setPessoaId(p[0].id.toString());
      }
    }).catch(() => {});
  };

  useEffect(() => {
    loadData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);
    try {
      await createTransacao({
        descricao,
        valor: parseFloat(valor),
        tipo: parseInt(tipo) as typeof TIPO_DESPESA | typeof TIPO_RECEITA,
        pessoaId: parseInt(pessoaId),
      });
      setDescricao('');
      setValor('');
      loadData();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Erro ao criar transação';
      setErrorMsg(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Transações</h1>
          <p className="page-subtitle">Gerencie suas receitas e despesas</p>
        </div>
      </div>

      <div className="card mb-8">
        <h2>Nova Transação</h2>
        {errorMsg && <div className="form-error-msg text-danger">{errorMsg}</div>}
        <form onSubmit={handleCreate} className="flex gap-4 items-center flex-mobile-col transacoes-form">
          <div className="form-group form-group-descricao">
            <label className="form-label">Descrição</label>
            <input
              required
              type="text"
              className="form-input"
              value={descricao}
              onChange={e => setDescricao(e.target.value)}
              placeholder="Ex: Supermercado"
            />
          </div>
          <div className="form-group form-group-valor">
            <label className="form-label">Valor</label>
            <input
              required
              type="number"
              step="0.01"
              min="0"
              className="form-input"
              value={valor}
              onChange={e => setValor(e.target.value)}
            />
          </div>
          <div className="form-group form-group-tipo">
            <label className="form-label">Tipo</label>
            <select className="form-select" value={tipo} onChange={e => setTipo(e.target.value)}>
              <option value={TIPO_DESPESA}>Despesa</option>
              <option value={TIPO_RECEITA}>Receita</option>
            </select>
          </div>
          <div className="form-group form-group-pessoa">
            <label className="form-label">Pessoa</label>
            <select className="form-select" value={pessoaId} onChange={e => setPessoaId(e.target.value)} required>
              <option value="" disabled>Selecione...</option>
              {pessoas.map((p: Pessoa) => (
                <option key={p.id} value={p.id}>{p.nome} (Idade: {p.idade})</option>
              ))}
            </select>
          </div>
          <div className="form-action-btn">
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Salvando...' : 'Adicionar'}
            </button>
          </div>
        </form>
      </div>

      <div className="card">
        <h2>Transações Registradas</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Descrição</th>
                <th>Valor</th>
                <th>Tipo</th>
                <th>Pessoa</th>
              </tr>
            </thead>
            <tbody>
              {transacoes.map((t: Transacao) => (
                <tr key={t.id}>
                  <td>{t.id}</td>
                  <td>{t.descricao}</td>
                  <td className={t.tipo === TIPO_DESPESA ? 'text-danger' : 'text-success'}>
                    {formatBRL(t.valor)}
                  </td>
                  <td>{t.tipo === TIPO_DESPESA ? 'Despesa' : 'Receita'}</td>
                  <td>{t.pessoa?.nome}</td>
                </tr>
              ))}
              {transacoes.length === 0 && (
                <tr>
                  <td colSpan={5} className="td-empty">
                    Nenhuma transação encontrada.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
