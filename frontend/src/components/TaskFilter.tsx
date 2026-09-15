interface Props {
  status: string;
  prioridade: string;
  onStatusChange: (v: string) => void;
  onPrioridadeChange: (v: string) => void;
}

export default function TaskFilter({ status, prioridade, onStatusChange, onPrioridadeChange }: Props) {
  return (
    <div className="filter-bar">
      <select value={status} onChange={(e) => onStatusChange(e.target.value)}>
        <option value="">Todos os status</option>
        <option value="Pendente">Pendente</option>
        <option value="Em andamento">Em andamento</option>
        <option value="Concluída">Concluída</option>
      </select>
      <select value={prioridade} onChange={(e) => onPrioridadeChange(e.target.value)}>
        <option value="">Todas as prioridades</option>
        <option value="Baixa">Baixa</option>
        <option value="Média">Média</option>
        <option value="Alta">Alta</option>
      </select>
    </div>
  );
}
