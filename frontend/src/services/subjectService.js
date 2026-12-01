import { api } from './api'

export const subjectService = {
  async list() { return (await api.get('/disciplinas')).data },
  async create(payload) { return (await api.post('/disciplinas', payload)).data },
  async update(id, payload) { return (await api.put(`/disciplinas/${id}`, payload)).data },
  async remove(id) { return (await api.delete(`/disciplinas/${id}`)).data },
}