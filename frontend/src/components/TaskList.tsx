import { classeBadgePrioridade, classeBadgeStatus } from '../utils/badge';

interface Tarefa {
  id: string;
  titulo: string;
  descricao?: string;
  status: string;
  prioridade: string;
  dataVencimento?: string;
}

interface Props {
  tarefas: Tarefa[];
  onMudarStatus: (id: string, status: string) => void;
  onExcluir: (id: string) => void;
}

function formatarData(data?: string) {
  if (!data) return null;
  const [ano, mes, dia] = data.split('-');
  return `${dia}/${mes}/${ano}`;
}

export default function TaskList({ tarefas, onMudarStatus, onExcluir }: Props) {
  if (tarefas.length === 0) {
    return (
      <div className="card">
        <div className="empty-state">Nenhuma tarefa encontrada. Que tal criar a primeira?</div>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tarefas.map((t) => (
        <li key={t.id} className="task-item">
          <div className="task-item-header">
            <div>
              <p className="task-title">{t.titulo}</p>
              {t.dataVencimento && <p className="task-due">Vence em {formatarData(t.dataVencimento)}</p>}
            </div>
            <span className={classeBadgePrioridade(t.prioridade)}>{t.prioridade}</span>
          </div>

          {t.descricao && <p className="task-description">{t.descricao}</p>}

          <div className="task-item-footer">
            <span className={classeBadgeStatus(t.status)}>{t.status}</span>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <select value={t.status} onChange={(e) => onMudarStatus(t.id, e.target.value)}>
                <option value="Pendente">Pendente</option>
                <option value="Em andamento">Em andamento</option>
                <option value="Concluída">Concluída</option>
              </select>
              <button className="btn btn-danger-ghost" onClick={() => onExcluir(t.id)}>
                Excluir
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
