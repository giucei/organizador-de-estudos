import { z } from "zod";

const id = z.coerce.number().int().positive();
const nullableId = z.preprocess(
  (value) => value === "" || value === null ? null : value === undefined ? undefined : Number(value),
  z.number().int().positive().nullable(),
);
const dateValue = z.preprocess(
  (value) => value === "" || value === null ? null : value,
  z.union([
    z.string().refine((value) => !Number.isNaN(Date.parse(value)), "Informe uma data válida."),
    z.date(),
  ]).nullable().transform((value) => typeof value === "string" ? new Date(value) : value),
);

export const registerSchema = z.object({
  nome: z.string().trim().min(3).max(100),
  email: z.string().trim().email().max(150).transform((value) => value.toLowerCase()),
  senha: z.string()
    .min(8)
    .max(128)
    .regex(/[A-ZÀ-Ú]/, "A senha deve conter uma letra maiúscula.")
    .regex(/\d/, "A senha deve conter um número."),
});

export const loginSchema = z.object({
  email: z.string().trim().email().max(150).transform((value) => value.toLowerCase()),
  senha: z.string().min(1).max(128),
});

export const subjectCreateSchema = z.object({
  nome: z.string().trim().min(2).max(100),
});

export const subjectUpdateSchema = subjectCreateSchema;

const taskFields = {
  titulo: z.string().trim().min(3).max(150),
  descricao: z.string().trim().max(5000).nullable(),
  prazo: dateValue,
  prioridade: z.enum(["BAIXA", "MEDIA", "ALTA"]),
  status: z.enum(["PENDENTE", "EM_ANDAMENTO", "CONCLUIDA"]),
  disciplinaId: nullableId,
};

export const taskCreateSchema = z.object({
  titulo: taskFields.titulo,
  descricao: taskFields.descricao.optional(),
  prazo: taskFields.prazo.optional(),
  prioridade: taskFields.prioridade.optional(),
  status: taskFields.status.optional(),
  disciplinaId: taskFields.disciplinaId.optional(),
});

export const taskUpdateSchema = z.object({
  titulo: taskFields.titulo.optional(),
  descricao: taskFields.descricao.optional(),
  prazo: taskFields.prazo.optional(),
  prioridade: taskFields.prioridade.optional(),
  status: taskFields.status.optional(),
  disciplinaId: taskFields.disciplinaId.optional(),
}).refine((value) => Object.keys(value).length > 0, "Informe ao menos um campo para atualizar.");

export const taskStatusSchema = z.object({ status: taskFields.status });

export const taskQuerySchema = z.object({
  status: taskFields.status.optional(),
  prioridade: taskFields.prioridade.optional(),
  disciplinaId: id.optional(),
  q: z.string().trim().max(150).optional(),
  ordem: z.enum(["asc", "desc"]).default("asc"),
});

export const idParamSchema = z.object({ id });