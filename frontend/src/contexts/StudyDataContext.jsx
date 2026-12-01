import { createContext, useContext, useEffect, useState } from 'react'
import { useAuth } from './AuthContext'
import { taskService } from '../services/taskService'
import { subjectService } from '../services/subjectService'

const StudyDataContext = createContext(null)
const palette = ['lilac', 'sage', 'peach', 'blue', 'pink', 'lemon']

function sampleData() {
  const today = new Date()
  const due = (offset, hour = 17) => {
    const date = new Date(today)
    date.setDate(date.getDate() + offset)
    date.setHours(hour, 0, 0, 0)
    return date.toISOString()
  }
  const subjects = [
    { id: 's1', nome: 'Psicologia da Educação', color: 'lilac' },
    { id: 's2', nome: 'Metodologia Científica', color: 'sage' },
    { id: 's3', nome: 'Sociologia', color: 'peach' },
    { id: 's4', nome: 'Didática', color: 'blue' },
  ]
  const tasks = [
    { id: 't1', titulo: 'Leitura: capítulo 4', descricao: 'Anotar os conceitos principais sobre aprendizagem.', disciplinaId: 's1', prazo: due(0, 18), prioridade: 'ALTA', status: 'EM_ANDAMENTO' },
    { id: 't2', titulo: 'Fichamento do artigo', descricao: 'Texto sobre pesquisa qualitativa.', disciplinaId: 's2', prazo: due(1), prioridade: 'MEDIA', status: 'PENDENTE' },
    { id: 't3', titulo: 'Preparar seminário', descricao: 'Organizar tópicos e referências do grupo.', disciplinaId: 's3', prazo: due(3), prioridade: 'ALTA', status: 'PENDENTE' },
    { id: 't4', titulo: 'Resumo: avaliação formativa', descricao: '', disciplinaId: 's4', prazo: due(-2), prioridade: 'BAIXA', status: 'CONCLUIDA' },
    { id: 't5', titulo: 'Revisar anotações da aula', descricao: '', disciplinaId: 's1', prazo: due(0, 20), prioridade: 'BAIXA', status: 'PENDENTE' },
    { id: 't6', titulo: 'Entrega do projeto de pesquisa', descricao: 'Versão final com referências revisadas.', disciplinaId: 's2', prazo: due(-1), prioridade: 'ALTA', status: 'PENDENTE' },
  ]
  return { tasks, subjects }
}

function unwrapList(value) { return Array.isArray(value) ? value : value?.tarefas || value?.disciplinas || value?.data || [] }
function colorSubjects(items) { return items.map((item, index) => ({ ...item, color: item.color || palette[index % palette.length] })) }

export function StudyDataProvider({ children }) {
  const { isDemo } = useAuth()
  const [tasks, setTasks] = useState([])
  const [subjects, setSubjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    async function load() {
      setLoading(true)
      setError('')
      if (isDemo) {
        const demo = sampleData()
        if (active) { setTasks(demo.tasks); setSubjects(demo.subjects); setLoading(false) }
        return
      }
      try {
        const [taskData, subjectData] = await Promise.all([taskService.list(), subjectService.list()])
        if (active) { setTasks(unwrapList(taskData)); setSubjects(colorSubjects(unwrapList(subjectData))) }
      } catch {
        if (active) setError('Não foi possível carregar os dados. Confirme se o backend e as rotas REST estão ativos.')
      } finally { if (active) setLoading(false) }
    }
    load()
    return () => { active = false }
  }, [isDemo])

  async function createTask(payload) {
    if (isDemo) { setTasks((items) => [{ ...payload, id: `t${Date.now()}` }, ...items]); return }
    const created = await taskService.create(payload)
    setTasks((items) => [created.tarefa || created, ...items])
  }
  async function updateTask(id, payload) {
    if (isDemo) { setTasks((items) => items.map((item) => item.id === id ? { ...item, ...payload } : item)); return }
    const updated = await taskService.update(id, payload)
    const task = updated.tarefa || updated
    setTasks((items) => items.map((item) => item.id === id ? task : item))
  }
  async function deleteTask(id) {
    if (!isDemo) await taskService.remove(id)
    setTasks((items) => items.filter((item) => item.id !== id))
  }
  async function createSubject(payload) {
    let subject
    if (isDemo) subject = { ...payload, id: `s${Date.now()}`, color: palette[subjects.length % palette.length] }
    else {
      const result = await subjectService.create(payload)
      subject = { ...(result.disciplina || result), color: palette[subjects.length % palette.length] }
    }
    setSubjects((items) => [...items, subject])
  }
  async function updateSubject(id, payload) {
    let subject = { ...payload }
    if (!isDemo) { const result = await subjectService.update(id, payload); subject = result.disciplina || result }
    setSubjects((items) => items.map((item) => item.id === id ? { ...item, ...subject } : item))
  }
  async function deleteSubject(id) {
    if (!isDemo) await subjectService.remove(id)
    setSubjects((items) => items.filter((item) => item.id !== id))
    setTasks((items) => items.map((item) => String(item.disciplinaId) === String(id) ? { ...item, disciplinaId: null } : item))
  }

  return <StudyDataContext.Provider value={{ tasks, subjects, loading, error, createTask, updateTask, deleteTask, createSubject, updateSubject, deleteSubject }}>{children}</StudyDataContext.Provider>
}

export function useStudyData() { return useContext(StudyDataContext) }