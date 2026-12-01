import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "../utils/prisma.js";
import { AppError } from "../utils/app-error.js";

const publicUserSelect = { id: true, nome: true, email: true, criadoEm: true };

export async function registerUser(data) {
  const existingUser = await prisma.usuario.findUnique({ where: { email: data.email }, select: { id: true } });
  if (existingUser) throw new AppError("Este e-mail já está cadastrado.", 409, "EMAIL_IN_USE");

  const senha = await bcrypt.hash(data.senha, 12);
  try {
    return await prisma.usuario.create({
      data: { nome: data.nome, email: data.email, senha },
      select: publicUserSelect,
    });
  } catch (error) {
    if (error.code === "P2002") throw new AppError("Este e-mail já está cadastrado.", 409, "EMAIL_IN_USE");
    throw error;
  }
}

export async function loginUser({ email, senha }) {
  const user = await prisma.usuario.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(senha, user.senha))) {
    throw new AppError("E-mail ou senha incorretos.", 401, "INVALID_CREDENTIALS");
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) throw new AppError("JWT_SECRET não está configurada no servidor.", 500, "AUTH_CONFIG_ERROR");
  const token = jwt.sign({ id: user.id }, secret, { expiresIn: process.env.JWT_EXPIRES_IN || "1d" });
  const { senha: ignored, ...usuario } = user;
  return { token, usuario };
}