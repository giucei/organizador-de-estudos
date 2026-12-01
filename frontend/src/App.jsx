import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { StudyDataProvider } from './contexts/StudyDataContext'
import AppShell from './components/AppShell'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Tasks from './pages/Tasks'
import Subjects from './pages/Subjects'
import Calendar from './pages/Calendar'
import Settings from './pages/Settings'

function PrivateRoutes() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />

  return (
    <StudyDataProvider>
      <AppShell />
    </StudyDataProvider>
  )
}

function AppRoutes() {
  const { user } = useAuth()
  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
      <Route path="/cadastro" element={user ? <Navigate to="/" replace /> : <Register />} />
      <Route element={<PrivateRoutes />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/tarefas" element={<Tasks />} />
        <Route path="/disciplinas" element={<Subjects />} />
        <Route path="/calendario" element={<Calendar />} />
        <Route path="/configuracoes" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to={user ? '/' : '/login'} replace />} />
    </Routes>
  )
}

export default function App() {
  return <AuthProvider><AppRoutes /></AuthProvider>
}
