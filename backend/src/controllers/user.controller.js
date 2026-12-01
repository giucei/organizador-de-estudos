import { getUserById } from "../services/user.service.js";

export async function me(req, res) {
  res.json({ usuario: await getUserById(req.user.id) });
}