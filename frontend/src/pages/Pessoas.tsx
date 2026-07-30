import { useEffect, useState } from 'react';
import { fetchPessoas, createPessoa, deletePessoa } from '../api';
import type { Pessoa } from '../types';
import '../styles/Pessoas.css';

export default function Pessoas() {
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadPessoas = () => fetchPessoas().then(setPessoas);

  useEffect(() => {
    loadPessoas();
  }, []);

  const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);
    try {
      await createPessoa({ nome, idade: parseInt(idade) });
      setNome('');
      setIdade('');
      loadPessoas();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Erro ao criar pessoa';
      setErrorMsg(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Tem certeza que deseja apagar? Todas as transações desta pessoa também serão deletadas.')) {
      try {
        await deletePessoa(id);
        loadPessoas();
      } catch {
        setErrorMsg('Não foi possível deletar a pessoa. Tente novamente.');
      }
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Pessoas</h1>
          <p className="page-subtitle">Gerencie as pessoas do sistema</p>
        </div>
      </div>

      <div className="card mb-8">
        <h2>Nova Pessoa</h2>
        {errorMsg && <div className="form-error-msg text-danger">{errorMsg}</div>}
        <form onSubmit={handleCreate} className="flex gap-4 items-center flex-mobile-col">
          <div className="form-group form-group-nome">
            <label className="form-label">Nome</label>
            <input
              required
              type="text"
              className="form-input"
              value={nome}
              onChange={e => setNome(e.target.value)}
              placeholder="Digite o nome..."
            />
          </div>
          <div className="form-group form-group-idade">
            <label className="form-label">Idade</label>
            <input
              required
              type="number"
              min="0"
              className="form-input"
              value={idade}
              onChange={e => setIdade(e.target.value)}
            />
          </div>
          <div className="form-action-btn">
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Salvando...' : 'Adicionar'}
            </button>
          </div>
        </form>
      </div>

      <div className="card">
        <h2>Pessoas Cadastradas</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>Idade</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {pessoas.map((p: Pessoa) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.nome}</td>
                  <td>{p.idade}</td>
                  <td>
                    <button onClick={() => handleDelete(p.id)} className="btn btn-danger btn-table-action">
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
              {pessoas.length === 0 && (
                <tr>
                  <td colSpan={4} className="td-empty">
                    Nenhuma pessoa encontrada.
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
