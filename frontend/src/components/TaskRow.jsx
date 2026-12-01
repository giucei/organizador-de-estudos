import { useState } from 'react'
import { Check, Circle, Clock3, MoreHorizontal } from 'lucide-react'
import { formatDate, priorityLabels, statusLabels } from '../utils/study'

export default function TaskRow({ task, subject, onToggle, onEdit, onDelete, compact = false }) {
  const completed = task.status === 'CONCLUIDA'
  const [error, setError] = useState('')
  async function toggle() {
    try { await onToggle(task); setError('') }
    catch { setError('Não foi possível atualizar a tarefa.') }
  }
  return <article className={`task-row ${completed ? 'task-completed' : ''} ${compact ? 'task-row-compact' : ''}`}><button className={`task-check ${completed ? 'checked' : ''}`} aria-label={completed ? 'Reabrir tarefa' : 'Marcar como concluída'} onClick={toggle}>{completed ? <Check size={14} /> : <Circle size={16} />}</button><div className="task-row-main"><strong>{task.titulo}</strong>{task.descricao && !compact && <p>{task.descricao}</p>}<div className="task-meta">{subject && <span className={`subject-mini subject-${subject.color || 'lilac'}`}><i />{subject.nome}</span>}<span className="task-deadline"><Clock3 size={13} />{formatDate(task.prazo, { day: 'numeric', month: 'short' })}</span></div>{error && <span className="task-inline-error" role="alert">{error}</span>}</div>{!compact && <div className="task-row-badges"><span className={`badge priority-${task.prioridade?.toLowerCase()}`}>{priorityLabels[task.prioridade] || task.prioridade}</span><span className={`badge status-${task.status?.toLowerCase()}`}>{statusLabels[task.status] || task.status}</span></div>}{!compact && <div className="task-actions"><button className="icon-button task-menu-trigger" aria-label={`Opções de ${task.titulo}`}><MoreHorizontal size={18} /></button><div className="task-action-popover"><button onClick={() => onEdit(task)}>Editar tarefa</button><button className="danger-text" onClick={() => onDelete(task)}>Excluir tarefa</button></div></div>}</article>
}