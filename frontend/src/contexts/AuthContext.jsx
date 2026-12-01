import { createContext, useContext, useEffect, useState } from 'react'
import { authService } from '../services/authService'
import { userService } from '../services/userService'
import { getApiMessage } from '../services/api'

const AuthContext = createContext(null)
const USER_KEY = 'estudos.user'
const DEMO_KEY = 'estudos.demo'

function getStoredUser() {
  try { return JSON.parse(localStorage.getItem(USER_KEY) || 'null') } catch { return null }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser)
  const [isDemo, setIsDemo] = useState(localStorage.getItem(DEMO_KEY) === 'true')

  useEffect(() => {
    function clearExpiredSession() {
      localStorage.removeItem('estudos.token')
      localStorage.removeItem(USER_KEY)
      setUser(null)
      setIsDemo(false)
    }
    window.addEventListener('estudos:session-expired', clearExpiredSession)
    return () => window.removeEventListener('estudos:session-expired', clearExpiredSession)
  }, [])

  useEffect(() => {
    if (isDemo || !localStorage.getItem('estudos.token')) return
    let active = true
    userService.me().then((result) => {
      const currentUser = result.usuario || result
      if (active) {
        localStorage.setItem(USER_KEY, JSON.stringify(currentUser))
        setUser(currentUser)
      }
    }).catch(() => {})
    return () => { active = false }
  }, [isDemo])

  async function login(credentials) {
    try {
      const result = await authService.login(credentials)
      const token = result.token || result.accessToken
      const nextUser = result.usuario || result.user
      if (!token || !nextUser) throw new Error('A resposta da API não contém usuário e token válidos.')
      localStorage.setItem('estudos.token', token)
      localStorage.setItem(USER_KEY, JSON.stringify(nextUser))
      localStorage.removeItem(DEMO_KEY)
      setIsDemo(false)
      setUser(nextUser)
    } catch (error) {
      throw new Error(getApiMessage(error, error.message || 'Não foi possível entrar. Verifique seus dados e tente novamente.'))
    }
  }

  async function register(payload) {
    try { return await authService.register(payload) }
    catch (error) { throw new Error(getApiMessage(error, 'Não foi possível criar a conta. A API de cadastro ainda pode não estar disponível.')) }
  }

  function enterDemo() {
    const demoUser = { id: 'demo', nome: 'Marina Oliveira', email: 'marina@demo.local' }
    localStorage.removeItem('estudos.token')
    localStorage.setItem(USER_KEY, JSON.stringify(demoUser))
    localStorage.setItem(DEMO_KEY, 'true')
    setUser(demoUser)
    setIsDemo(true)
  }

  function logout() {
    const token = localStorage.getItem('estudos.token')
    if (token) authService.logout(token).catch(() => {})
    localStorage.removeItem('estudos.token')
    localStorage.removeItem(USER_KEY)
    localStorage.removeItem(DEMO_KEY)
    setUser(null)
    setIsDemo(false)
  }

  return <AuthContext.Provider value={{ user, isDemo, login, register, enterDemo, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() { return useContext(AuthContext) }