import test from "node:test";
import assert from "node:assert/strict";
import {
  loginSchema,
  registerSchema,
  subjectCreateSchema,
  taskCreateSchema,
  taskQuerySchema,
  taskUpdateSchema,
} from "./validation.js";

test("registration normalizes e-mail and enforces password requirements", () => {
  const parsed = registerSchema.parse({ nome: " Ana Silva ", email: "ANA@example.com", senha: "Estudar123" });
  assert.equal(parsed.nome, "Ana Silva");
  assert.equal(parsed.email, "ana@example.com");
  assert.equal(registerSchema.safeParse({ nome: "Ana", email: "ana@example.com", senha: "senha123" }).success, false);
});

test("login accepts valid credentials and rejects invalid e-mail", () => {
  assert.equal(loginSchema.safeParse({ email: "ana@example.com", senha: "12345678" }).success, true);
  assert.equal(loginSchema.safeParse({ email: "ana", senha: "12345678" }).success, false);
});

test("subject names are trimmed and bounded", () => {
  assert.deepEqual(subjectCreateSchema.parse({ nome: "  Matemática  " }), { nome: "Matemática" });
  assert.equal(subjectCreateSchema.safeParse({ nome: " " }).success, false);
});

test("task input converts optional identifiers and dates", () => {
  const parsed = taskCreateSchema.parse({
    titulo: "  Revisar conteúdo  ",
    disciplinaId: "12",
    prazo: "2026-12-10T12:00:00.000Z",
  });
  assert.equal(parsed.titulo, "Revisar conteúdo");
  assert.equal(parsed.disciplinaId, 12);
  assert.ok(parsed.prazo instanceof Date);
  assert.equal(taskCreateSchema.safeParse({ titulo: "ok" }).success, false);
  assert.equal(taskUpdateSchema.safeParse({}).success, false);
});

test("task filters validate enum values and default sort order", () => {
  assert.equal(taskQuerySchema.parse({}).ordem, "asc");
  assert.equal(taskQuerySchema.safeParse({ status: "INVALIDO" }).success, false);
});