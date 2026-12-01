import { prisma } from "../utils/prisma.js";
import { AppError } from "../utils/app-error.js";

export async function getUserById(id) {
  const user = await prisma.usuario.findUnique({
    where: { id },
    select: { id: true, nome: true, email: true, criadoEm: true },
  });
  if (!user) throw new AppError("Usuário não encontrado.", 404, "USER_NOT_FOUND");
  return user;
}