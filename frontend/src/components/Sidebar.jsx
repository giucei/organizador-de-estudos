import { BookOpen, CalendarDays, ChartNoAxesCombined, CircleHelp, LayoutDashboard, LogOut, Settings2, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const links = [
  { to: '/', label: 'Visão geral', icon: LayoutDashboard, end: true },
  { to: '/tarefas', label: 'Minhas tarefas', icon: ChartNoAxesCombined },
  { to: '/disciplinas', label: 'Disciplinas', icon: BookOpen },
  { to: '/calendario', label: 'Calendário', icon: CalendarDays },
]

export default function Sidebar({ open, onClose }) {
  const { logout } = useAuth()
  return <><button className={`sidebar-scrim ${open ? 'scrim-visible' : ''}`} aria-label="Fechar menu" onClick={onClose} /><aside className={`sidebar ${open ? 'sidebar-open' : ''}`}><div className="brand"><div className="brand-mark"><BookOpen size={19} strokeWidth={2.2} /></div><div className="brand-name">organiza<span>+</span><small>ORGANIZADOR DE ESTUDOS</small></div><button className="icon-button sidebar-close" onClick={onClose} aria-label="Fechar menu"><X size={18} /></button></div><div className="nav-caption">MENU PRINCIPAL</div><nav className="side-nav" aria-label="Navegação principal">{links.map(({ to, label, icon: Icon, end }) => <NavLink key={to} to={to} end={end} onClick={onClose} className={({ isActive }) => `nav-link ${isActive ? 'nav-active' : ''}`}><Icon size={18} /><span>{label}</span></NavLink>)}</nav><div className="sidebar-note"><div className="note-icon"><CircleHelp size={17} /></div><strong>Um passo de cada vez</strong><p>Seu progresso acontece no ritmo que funciona para você.</p></div><div className="sidebar-bottom"><NavLink to="/configuracoes" onClick={onClose} className={({ isActive }) => `nav-link ${isActive ? 'nav-active' : ''}`}><Settings2 size={18} /><span>Configurações</span></NavLink><button className="nav-link signout-link" onClick={logout}><LogOut size={18} /><span>Sair da conta</span></button></div></aside></>
}