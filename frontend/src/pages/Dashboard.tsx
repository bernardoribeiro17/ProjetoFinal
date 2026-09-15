import { useEffect, useState } from 'react';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';
import TaskForm from '../components/TaskForm';
import TaskFilter from '../components/TaskFilter';
import TaskList from '../components/TaskList';

interface Tarefa {
  id: string;
  titulo: string;
  descricao?: string;
  status: string;
  prioridade: string;
  dataVencimento?: string;
}

interface Resumo {
  total: number;
  porStatus: Record<string, number>;
  porPrioridade: Record<string, number>;
}

export default function Dashboard() {
  const { usuario, logout } = useAuth();
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [resumo, setResumo] = useState<Resumo | null>(null);
  const [status, setStatus] = useState('');
  const [prioridade, setPrioridade] = useState('');
  const [carregando, setCarregando] = useState(true);

  async function carregarTarefas() {
    const params: any = {};
    if (status) params.status = status;
    if (prioridade) params.prioridade = prioridade;
    const { data } = await api.get('/tasks', { params });
    setTarefas(data);
  }

  async function carregarResumo() {
    const { data } = await api.get('/tasks/dashboard');
    setResumo(data);
  }

  useEffect(() => {
    setCarregando(true);
    Promise.all([carregarTarefas(), carregarResumo()]).finally(() => setCarregando(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, prioridade]);

  async function criarTarefa(dados: any) {
    await api.post('/tasks', dados);
    carregarTarefas();
    carregarResumo();
  }

  async function mudarStatus(id: string, novoStatus: string) {
    await api.patch(`/tasks/${id}`, { status: novoStatus });
    carregarTarefas();
    carregarResumo();
  }

  async function excluirTarefa(id: string) {
    await api.delete(`/tasks/${id}`);
    carregarTarefas();
    carregarResumo();
  }

  return (
    <div className="app-shell">
      <div className="topbar">
        <div className="auth-brand" style={{ marginBottom: 0 }}>
          <div className="auth-brand-icon">T</div>
          <span className="auth-brand-title">Tarefas</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span className="topbar-user">
            Olá, <strong>{usuario?.name}</strong>
          </span>
          <button className="btn btn-secondary" onClick={logout}>
            Sair
          </button>
        </div>
      </div>

      <div className="page-container">
        <h1 className="page-title">Minhas tarefas</h1>
        <p className="page-subtitle">Organize, priorize e acompanhe o andamento das suas tarefas.</p>

        {resumo && (
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">{resumo.total}</div>
              <div className="stat-label">Total</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{resumo.porStatus['Pendente'] || 0}</div>
              <div className="stat-label">Pendente</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{resumo.porStatus['Em andamento'] || 0}</div>
              <div className="stat-label">Em andamento</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{resumo.porStatus['Concluída'] || 0}</div>
              <div className="stat-label">Concluída</div>
            </div>
          </div>
        )}

        <TaskForm onCriar={criarTarefa} />

        <TaskFilter status={status} prioridade={prioridade} onStatusChange={setStatus} onPrioridadeChange={setPrioridade} />

        {carregando ? (
          <div className="card">
            <div className="empty-state">Carregando tarefas...</div>
          </div>
        ) : (
          <TaskList tarefas={tarefas} onMudarStatus={mudarStatus} onExcluir={excluirTarefa} />
        )}
      </div>
    </div>
  );
}
