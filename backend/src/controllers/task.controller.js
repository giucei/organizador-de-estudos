import * as tasks from "../services/task.service.js";

export async function list(req, res) {
  res.json({ tarefas: await tasks.listTasks(req.user.id, req.validated.query) });
}

export async function get(req, res) {
  res.json({ tarefa: await tasks.getTask(req.user.id, req.validated.params.id) });
}

export async function create(req, res) {
  const tarefa = await tasks.createTask(req.user.id, req.validated.body);
  res.status(201).json({ tarefa });
}

export async function update(req, res) {
  const tarefa = await tasks.updateTask(req.user.id, req.validated.params.id, req.validated.body);
  res.json({ tarefa });
}

export async function updateStatus(req, res) {
  const tarefa = await tasks.updateTask(req.user.id, req.validated.params.id, req.validated.body);
  res.json({ tarefa });
}

export async function remove(req, res) {
  await tasks.deleteTask(req.user.id, req.validated.params.id);
  res.status(204).end();
}