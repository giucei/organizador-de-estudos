import { useState } from 'react'
import { X } from 'lucide-react'
import { localDateTime } from '../utils/study'

const blank = { titulo: '', descricao: '', disciplinaId: '', prazo: '', prioridade: 'MEDIA', status: 'PENDENTE' }

export default function TaskModal({ open, task, subjects, onClose, onSave }) {
  const [form, setForm] = useState(() => task ? { ...blank, ...task, prazo: localDateTime(task.prazo), disciplinaId: task.disciplinaId || '' } : blank)
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  if (!open) return null
  async function submit(event) {
    event.preventDefault()
    if (form.titulo.trim().length < 3) { setMessage('Informe um título com pelo menos 3 caracteres.'); return }
    setSaving(true); setMessage('')
    try { await onSave({ ...form, titulo: form.titulo.trim(), descricao: form.descricao.trim(), disciplinaId: form.disciplinaId || null, prazo: form.prazo ? new Date(form.prazo).toISOString() : null }); onClose() }
    catch (error) { setMessage(error.message || 'Não foi possível salvar. Tente novamente.') }
    finally { setSaving(false) }
  }
  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><section className="modal-panel" role="dialog" aria-modal="true" aria-labelledby="task-modal-title"><div className="modal-heading"><div><span className="eyebrow">ORGANIZE SEU TEMPO</span><h2 id="task-modal-title">{task ? 'Editar tarefa' : 'Nova tarefa'}</h2></div><button className="icon-button" onClick={onClose} aria-label="Fechar"><X size={19} /></button></div><form onSubmit={submit} className="form-stack"><label className="field-label">Título<input autoFocus maxLength={150} value={form.titulo} onChange={(event) => setForm({ ...form, titulo: event.target.value })} placeholder="Ex.: Revisar capítulo 3" required /></label><label className="field-label">Descrição <span className="optional">OPCIONAL</span><textarea rows="3" value={form.descricao || ''} onChange={(event) => setForm({ ...form, descricao: event.target.value })} placeholder="Adicione detalhes ou anotações" /></label><div className="field-grid"><label className="field-label">Disciplina<select value={form.disciplinaId} onChange={(event) => setForm({ ...form, disciplinaId: event.target.value })}><option value="">Sem disciplina</option>{subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.nome}</option>)}</select></label><label className="field-label">Prazo<input type="datetime-local" value={form.prazo} onChange={(event) => setForm({ ...form, prazo: event.target.value })} /></label><label className="field-label">Prioridade<select value={form.prioridade} onChange={(event) => setForm({ ...form, prioridade: event.target.value })}><option value="BAIXA">Baixa</option><option value="MEDIA">Média</option><option value="ALTA">Alta</option></select></label><label className="field-label">Status<select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}><option value="PENDENTE">Pendente</option><option value="EM_ANDAMENTO">Em andamento</option><option value="CONCLUIDA">Concluída</option></select></label></div>{message && <p className="form-error" role="alert">{message}</p>}<div className="modal-actions"><button type="button" className="button button-quiet" onClick={onClose}>Cancelar</button><button className="button button-primary" disabled={saving}>{saving ? 'Salvando...' : task ? 'Salvar alterações' : 'Criar tarefa'}</button></div></form></section></div>
}