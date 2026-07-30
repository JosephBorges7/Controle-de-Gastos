import { useEffect, useState } from 'react';
import { fetchTotais } from '../api';
import type { TotaisData, TotalPessoa } from '../types';
import { formatBRL } from '../utils/format';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import '../styles/Dashboard.css';

export default function Dashboard() {
  const [data, setData] = useState<TotaisData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchTotais()
      .then(setData)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="dashboard-loading">Carregando...</div>;
  if (error || !data) return (
    <div className="dashboard-error">
      <h2>Erro de Conexão</h2>
      <p>Não foi possível conectar ao servidor (Backend). Certifique-se de que a API está rodando.</p>
    </div>
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Visão Geral</h1>
          <p className="page-subtitle">Acompanhe o balanço geral</p>
        </div>
      </div>

      <div className="totals-grid">
        {/* Saldo Líquido — Card principal verde */}
        <div className="card card-saldo">
          <div className="card-saldo-header">
            <h3 className="card-saldo-title">Saldo Líquido</h3>
            <Wallet size={24} className="card-saldo-icon" />
          </div>
          <p className="card-saldo-value">{formatBRL(data.saldoLiquidoGeral)}</p>
          <div className="card-saldo-description">Balanço total de todas as contas</div>
        </div>

        {/* Receitas */}
        <div className="card card-metric">
          <div className="card-metric-header">
            <h3 className="card-metric-title">Receitas</h3>
            <div className="card-metric-icon-success">
              <TrendingUp size={20} />
            </div>
          </div>
          <p className="card-metric-value">{formatBRL(data.totalReceitasGeral)}</p>
        </div>

        {/* Despesas */}
        <div className="card card-metric">
          <div className="card-metric-header">
            <h3 className="card-metric-title">Despesas</h3>
            <div className="card-metric-icon-danger">
              <TrendingDown size={20} />
            </div>
          </div>
          <p className="card-metric-value">{formatBRL(data.totalDespesasGeral)}</p>
        </div>
      </div>

      <div className="card card-table">
        <h2 className="card-table-title">Saldos por Pessoa</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Receitas</th>
                <th>Despesas</th>
                <th>Saldo</th>
              </tr>
            </thead>
            <tbody>
              {data.pessoas.map((p: TotalPessoa) => (
                <tr key={p.id}>
                  <td className="td-name">{p.nome}</td>
                  <td className="td-success">{formatBRL(p.totalReceitas)}</td>
                  <td className="td-danger">{formatBRL(p.totalDespesas)}</td>
                  <td className={p.saldo >= 0 ? 'td-saldo-positive' : 'td-saldo-negative'}>
                    {p.saldo >= 0 ? '+' : ''}{formatBRL(p.saldo)}
                  </td>
                </tr>
              ))}
              {data.pessoas.length === 0 && (
                <tr>
                  <td colSpan={4} className="td-empty">
                    Nenhuma pessoa cadastrada.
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
