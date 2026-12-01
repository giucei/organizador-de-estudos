import { useMemo, useState } from 'react'
import { CheckCheck, Filter, ListTodo, Plus, Search, SlidersHorizontal } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { useStudyData } from '../contexts/StudyDataContext'
import TaskModal from '../components/TaskModal'
import TaskRow from '../components/TaskRow'

export default function Tasks() {
  const { tasks, subjects, loading, createTask, updateTask, deleteTask } = useStudyData()
  const [params, setParams] = useSearchParams()
  const query = params.get('q') || ''
  const [status, setStatus] = useState('TODAS')
  const [priority, setPriority] = useState('TODAS')
  const [subject, setSubject] = useState('TODAS')
  const [sort, setSort] = useState('prazo')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [notice, setNotice] = useState('')
  const filteredTasks = useMemo(() => tasks.filter((task) => {
    const search = query.trim().toLocaleLowerCase('pt-BR')
    const matchesText = !search || `${task.titulo} ${task.descricao || ''}`.toLocaleLowerCase('pt-BR').includes(search)
    return matchesText && (status === 'TODAS' || task.status === status) && (priority === 'TODAS' || task.prioridade === priority) && (subject === 'TODAS' || String(task.disciplinaId) === subject)
  }).sort((a, b) => sort === 'prioridade' ? ['ALTA', 'MEDIA', 'BAIXA'].indexOf(a.prioridade) - ['ALTA', 'MEDIA', 'BAIXA'].indexOf(b.prioridade) : (a.prazo ? new Date(a.prazo).getTime() : Infinity) - (b.prazo ? new Date(b.prazo).getTime() : Infinity)), [tasks, query, status, priority, subject, sort])
  const completed = tasks.filter((task) => task.status === 'CONCLUIDA').length
  function openCreate() { setEditing(null); setModalOpen(true) }
  function openEdit(task) { setEditing(task); setModalOpen(true) }
  async function saveTask(payload) { if (editing) await updateTask(editing.id, payload); else await createTask(payload); setNotice(editing ? 'Tarefa atualizada.' : 'Tarefa criada.') }
  async function removeTask(task) { if (!window.confirm(`Excluir “${task.titulo}”? Esta ação não pode ser desfeita.`)) return; try { await deleteTask(task.id); setNotice('Tarefa excluída.') } catch { setNotice('Não foi possível excluir esta tarefa.') } }
  function setQueryValue(value) { setParams(value ? { q: value } : {}, { replace: true }) }
  return <div className="page-enter"><div className="page-heading-row"><div><span className="eyebrow">PLANEJE COM INTENÇÃO</span><h1>Minhas tarefas</h1><p>Um lugar para organizar o que precisa ser feito.</p></div><button className="button button-primary" onClick={openCreate}><Plus size={17} /> Nova tarefa</button></div><section className="task-overview-strip"><div className="overview-icon"><ListTodo size={19} /></div><div><strong>{tasks.length} tarefas</strong><span>organizadas no seu espaço</span></div><span className="overview-divider" /><div className="overview-complete"><CheckCheck size={16} /><span>{completed} concluídas</span></div><div className="overview-track"><i style={{ width: `${tasks.length ? completed / tasks.length * 100 : 0}%` }} /></div></section>{notice && <div className="notice notice-success" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Fechar aviso">×</button></div>}<section className="task-manager-panel"><div className="task-toolbar"><label className="task-search"><Search size={17} /><input placeholder="Buscar por título ou descrição" value={query} onChange={(event) => setQueryValue(event.target.value)} /><kbd>⌘ K</kbd></label><div className="filter-label"><SlidersHorizontal size={15} /> Filtrar por</div><select aria-label="Filtrar por status" value={status} onChange={(event) => setStatus(event.target.value)}><option value="TODAS">Todos os status</option><option value="PENDENTE">Pendente</option><option value="EM_ANDAMENTO">Em andamento</option><option value="CONCLUIDA">Concluída</option></select><select aria-label="Filtrar por disciplina" value={subject} onChange={(event) => setSubject(event.target.value)}><option value="TODAS">Todas as disciplinas</option>{subjects.map((item) => <option key={item.id} value={item.id}>{item.nome}</option>)}</select><select aria-label="Filtrar por prioridade" value={priority} onChange={(event) => setPriority(event.target.value)}><option value="TODAS">Todas as prioridades</option><option value="ALTA">Alta</option><option value="MEDIA">Média</option><option value="BAIXA">Baixa</option></select><select aria-label="Ordenar tarefas" value={sort} onChange={(event) => setSort(event.target.value)}><option value="prazo">Prazo mais próximo</option><option value="prioridade">Maior prioridade</option></select></div><div className="task-list-header"><span><Filter size={14} /> {filteredTasks.length} {filteredTasks.length === 1 ? 'tarefa' : 'tarefas'}</span><span>TÍTULO / DISCIPLINA</span><span>PRIORIDADE · STATUS</span><span /></div>{loading ? <div className="loading-panel"><span className="spinner" /> Carregando tarefas...</div> : filteredTasks.length ? <div className="task-table">{filteredTasks.map((task) => <TaskRow key={task.id} task={task} subject={subjects.find((item) => item.id === task.disciplinaId)} onToggle={(item) => updateTask(item.id, { status: item.status === 'CONCLUIDA' ? 'PENDENTE' : 'CONCLUIDA' })} onEdit={openEdit} onDelete={removeTask} />)}</div> : <div className="empty-state"><div className="empty-illustration"><ListTodo size={23} /></div><h3>Nenhuma tarefa por aqui</h3><p>{tasks.length ? 'Tente ajustar os filtros ou a busca.' : 'Adicione uma tarefa e organize seu próximo passo.'}</p>{!tasks.length && <button className="button button-primary" onClick={openCreate}><Plus size={16} /> Criar primeira tarefa</button>}</div>}</section><TaskModal key={`${modalOpen}-${editing?.id || 'nova'}`} open={modalOpen} task={editing} subjects={subjects} onClose={() => setModalOpen(false)} onSave={saveTask} /></div>
}