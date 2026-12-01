import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('estudos.token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use((response) => response, (error) => {
  const isUnauthorized = error.response?.status === 401
  const isAuthRequest = /\/auth\/(login|register|logout)/.test(error.config?.url || '')
  if (isUnauthorized && !isAuthRequest && localStorage.getItem('estudos.token')) {
    localStorage.removeItem('estudos.token')
    localStorage.removeItem('estudos.user')
    window.dispatchEvent(new Event('estudos:session-expired'))
  }
  return Promise.reject(error)
})

export function getApiMessage(error, fallback) {
  return error.response?.data?.mensagem || error.response?.data?.message || fallback
}