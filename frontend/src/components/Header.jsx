import { useState } from 'react'
import { Bell, ChevronDown, Menu, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Header({ onMenu }) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [today] = useState(() => new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date()))
  function submit(event) { event.preventDefault(); navigate(`/tarefas?q=${encodeURIComponent(search.trim())}`) }
  return <header className="topbar"><button className="icon-button menu-button" aria-label="Abrir menu" onClick={onMenu}><Menu size={20} /></button><div className="topbar-date"><span className="date-kicker">HOJE</span><span>{today}</span></div><form className="top-search" onSubmit={submit}><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar tarefas..." aria-label="Buscar tarefas" /><kbd>↵</kbd></form><span className="notification-indicator" title="Nenhuma notificação nova" aria-label="Nenhuma notificação nova"><Bell size={18} /><i /></span><button className="profile-chip" onClick={() => navigate('/configuracoes')} aria-label="Abrir configurações do perfil"><span className="avatar">{user?.nome?.[0] || 'E'}</span><span className="profile-name">{user?.nome?.split(' ')[0] || 'Estudante'}</span><ChevronDown size={15} /></button></header>
}