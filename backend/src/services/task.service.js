import { prisma } from "../utils/prisma.js";
import { AppError } from "../utils/app-error.js";

async function ensureOwnedSubject(usuarioId, disciplinaId) {
  if (disciplinaId == null) return;
  const subject = await prisma.disciplina.findFirst({ where: { id: disciplinaId, usuarioId }, select: { id: true } });
  if (!subject) throw new AppError("A disciplina selecionada não existe ou não pertence à sua conta.", 400, "INVALID_SUBJECT");
}

async function getOwnedTask(usuarioId, id) {
  const task = await prisma.tarefa.findFirst({ where: { id, usuarioId } });
  if (!task) throw new AppError("Tarefa não encontrada.", 404, "TASK_NOT_FOUND");
  return task;
}

export async function listTasks(usuarioId, filters) {
  const where = { usuarioId };
  if (filters.status) where.status = filters.status;
  if (filters.prioridade) where.prioridade = filters.prioridade;
  if (filters.disciplinaId) where.disciplinaId = filters.disciplinaId;
  if (filters.q) where.OR = [
    { titulo: { contains: filters.q } },
    { descricao: { contains: filters.q } },
  ];

  return prisma.tarefa.findMany({
    where,
    orderBy: [{ prazo: filters.ordem || "asc" }, { criadoEm: "desc" }],
  });
}

export async function getTask(usuarioId, id) {
  return getOwnedTask(usuarioId, id);
}

export async function createTask(usuarioId, data) {
  await ensureOwnedSubject(usuarioId, data.disciplinaId);
  return prisma.tarefa.create({
    data: {
      ...data,
      usuarioId,
      prioridade: data.prioridade || "MEDIA",
      status: data.status || "PENDENTE",
    },
  });
}

export async function updateTask(usuarioId, id, data) {
  await getOwnedTask(usuarioId, id);
  if (Object.hasOwn(data, "disciplinaId")) await ensureOwnedSubject(usuarioId, data.disciplinaId);
  return prisma.tarefa.update({ where: { id }, data });
}

export async function deleteTask(usuarioId, id) {
  await getOwnedTask(usuarioId, id);
  await prisma.tarefa.delete({ where: { id } });
}