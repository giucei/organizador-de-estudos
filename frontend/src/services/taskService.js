import { api } from './api'

export const taskService = {
  async list() { return (await api.get('/tarefas')).data },
  async create(payload) { return (await api.post('/tarefas', payload)).data },
  async update(id, payload) { return (await api.put(`/tarefas/${id}`, payload)).data },
  async remove(id) { return (await api.delete(`/tarefas/${id}`)).data },
}