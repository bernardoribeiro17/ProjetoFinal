import { useState, FormEvent } from 'react';

interface Props {
  onCriar: (tarefa: { titulo: string; descricao?: string; prioridade: string; dataVencimento?: string }) => void;
}

export default function TaskForm({ onCriar }: Props) {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [prioridade, setPrioridade] = useState('Média');
  const [dataVencimento, setDataVencimento] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!titulo.trim()) return;
    onCriar({ titulo, descricao, prioridade, dataVencimento: dataVencimento || undefined });
    setTitulo('');
    setDescricao('');
    setPrioridade('Média');
    setDataVencimento('');
  }

  return (
    <div className="card">
      <h3 className="card-title">Nova tarefa</h3>
      <form onSubmit={handleSubmit}>
        <div className="task-form-grid">
          <div className="field field-full">
            <label htmlFor="titulo">Título</label>
            <input id="titulo" placeholder="Ex: Enviar relatório semanal" value={titulo} onChange={(e) => setTitulo(e.target.value)} required />
          </div>
          <div className="field field-full">
            <label htmlFor="descricao">Descrição</label>
            <input id="descricao" placeholder="Detalhes (opcional)" value={descricao} onChange={(e) => setDescricao(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="prioridade">Prioridade</label>
            <select id="prioridade" value={prioridade} onChange={(e) => setPrioridade(e.target.value)}>
              <option value="Baixa">Baixa</option>
              <option value="Média">Média</option>
              <option value="Alta">Alta</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="vencimento">Vencimento</label>
            <input id="vencimento" type="date" value={dataVencimento} onChange={(e) => setDataVencimento(e.target.value)} />
          </div>
        </div>
        <button className="btn btn-primary" type="submit" style={{ width: 'auto', padding: '10px 20px' }}>
          + Adicionar tarefa
        </button>
      </form>
    </div>
  );
}
