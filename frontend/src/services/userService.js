import { api } from './api'

export const userService = {
  async me() { return (await api.get('/usuarios/me')).data },
}