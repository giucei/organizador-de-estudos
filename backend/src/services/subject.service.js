import { prisma } from "../utils/prisma.js";
import { AppError } from "../utils/app-error.js";

export async function listSubjects(usuarioId) {
  return prisma.disciplina.findMany({
    where: { usuarioId },
    include: { _count: { select: { tarefas: true } } },
    orderBy: { nome: "asc" },
  });
}

export async function getSubject(usuarioId, id) {
  const subject = await prisma.disciplina.findFirst({ where: { id, usuarioId } });
  if (!subject) throw new AppError("Disciplina não encontrada.", 404, "SUBJECT_NOT_FOUND");
  return subject;
}

export async function createSubject(usuarioId, data) {
  return prisma.disciplina.create({ data: { ...data, usuarioId } });
}

export async function updateSubject(usuarioId, id, data) {
  await getSubject(usuarioId, id);
  return prisma.disciplina.update({ where: { id }, data });
}

export async function deleteSubject(usuarioId, id) {
  await getSubject(usuarioId, id);
  await prisma.disciplina.delete({ where: { id } });
}