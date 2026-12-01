import { AppError } from "../utils/app-error.js";

export function notFoundHandler(req, res, next) {
  next(new AppError(`Rota não encontrada: ${req.method} ${req.path}`, 404, "NOT_FOUND"));
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  if (error?.type === "entity.parse.failed") {
    return res.status(400).json({ mensagem: "O corpo da requisição contém JSON inválido.", codigo: "INVALID_JSON" });
  }

  const statusCode = error instanceof AppError ? error.statusCode : 500;
  const code = error instanceof AppError ? error.code : error?.code || "INTERNAL_ERROR";
  if (statusCode >= 500) console.error("Erro não tratado na API:", error);

  return res.status(statusCode).json({
    mensagem: statusCode === 500 ? "Ocorreu um erro interno. Tente novamente." : error.message,
    codigo: code,
  });
}