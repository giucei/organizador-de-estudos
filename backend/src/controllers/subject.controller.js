import * as subjects from "../services/subject.service.js";

export async function list(req, res) {
  res.json({ disciplinas: await subjects.listSubjects(req.user.id) });
}

export async function get(req, res) {
  res.json({ disciplina: await subjects.getSubject(req.user.id, req.validated.params.id) });
}

export async function create(req, res) {
  const disciplina = await subjects.createSubject(req.user.id, req.validated.body);
  res.status(201).json({ disciplina });
}

export async function update(req, res) {
  const disciplina = await subjects.updateSubject(req.user.id, req.validated.params.id, req.validated.body);
  res.json({ disciplina });
}

export async function remove(req, res) {
  await subjects.deleteSubject(req.user.id, req.validated.params.id);
  res.status(204).end();
}