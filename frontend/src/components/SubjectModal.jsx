import { useState } from 'react'
import { X } from 'lucide-react'

export default function SubjectModal({ open, subject, onClose, onSave }) {
  const [name, setName] = useState(() => subject?.nome || '')
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  if (!open) return null
  async function submit(event) {
    event.preventDefault()
    if (name.trim().length < 2) { setMessage('O nome deve ter pelo menos 2 caracteres.'); return }
    setSaving(true)
    try { await onSave({ nome: name.trim() }); onClose() }
    catch (error) { setMessage(error.message || 'Não foi possível salvar esta disciplina.') }
    finally { setSaving(false) }
  }
  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><section className="modal-panel modal-compact" role="dialog" aria-modal="true" aria-labelledby="subject-modal-title"><div className="modal-heading"><div><span className="eyebrow">SUA VIDA ACADÊMICA</span><h2 id="subject-modal-title">{subject ? 'Editar disciplina' : 'Nova disciplina'}</h2></div><button className="icon-button" onClick={onClose} aria-label="Fechar"><X size={19} /></button></div><form onSubmit={submit} className="form-stack"><label className="field-label">Nome da disciplina<input autoFocus maxLength={100} value={name} onChange={(event) => setName(event.target.value)} placeholder="Ex.: História da Educação" required /></label>{message && <p className="form-error" role="alert">{message}</p>}<div className="modal-actions"><button type="button" className="button button-quiet" onClick={onClose}>Cancelar</button><button className="button button-primary" disabled={saving}>{saving ? 'Salvando...' : 'Salvar disciplina'}</button></div></form></section></div>
}