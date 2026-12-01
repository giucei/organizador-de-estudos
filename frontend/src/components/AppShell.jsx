import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useStudyData } from '../contexts/StudyDataContext'
import Sidebar from './Sidebar'
import Header from './Header'

export default function AppShell() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { isDemo } = useAuth()
  const { error } = useStudyData()
  return <div className="app-layout"><Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} /><div className="workspace"><Header onMenu={() => setMenuOpen(true)} /><main className="page-content">{isDemo && <div className="demo-banner"><span className="demo-dot" /> Modo demonstração · alterações válidas apenas nesta sessão</div>}{error && <div className="notice notice-error" role="alert">{error}</div>}<Outlet /></main></div></div>
}