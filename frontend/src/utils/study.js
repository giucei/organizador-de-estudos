export const statusLabels = { PENDENTE: 'Pendente', EM_ANDAMENTO: 'Em andamento', CONCLUIDA: 'Concluída' }
export const priorityLabels = { BAIXA: 'Baixa', MEDIA: 'Média', ALTA: 'Alta' }

export function formatDate(value, options = { day: '2-digit', month: 'short' }) {
  if (!value) return 'Sem prazo'
  return new Intl.DateTimeFormat('pt-BR', options).format(new Date(value))
}

export function isSameDay(first, second) {
  const a = new Date(first); const b = new Date(second)
  return a.getDate() === b.getDate() && a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear()
}

export function localDateTime(value) {
  if (!value) return ''
  const date = new Date(value)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}T${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
}