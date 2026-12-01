import { loginUser, registerUser } from "../services/auth.service.js";

export async function register(req, res) {
  const usuario = await registerUser(req.validated.body);
  res.status(201).json({ mensagem: "Cadastro realizado com sucesso.", usuario });
}

export async function login(req, res) {
  res.json(await loginUser(req.validated.body));
}

export function logout(req, res) {
  res.status(204).end();
}