import jwt from "jsonwebtoken";
import { AppError } from "../utils/app-error.js";

export function authenticate(req, res, next) {
  const [scheme, token] = (req.get("authorization") || "").split(" ");
  if (scheme !== "Bearer" || !token) {
    return next(new AppError("Autenticação necessária.", 401, "UNAUTHENTICATED"));
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return next(new AppError("JWT_SECRET não está configurada no servidor.", 500, "AUTH_CONFIG_ERROR"));
  }

  try {
    const payload = jwt.verify(token, secret);
    if (!Number.isInteger(payload.id)) throw new Error("Invalid token subject");
    req.user = { id: payload.id };
    next();
  } catch {
    next(new AppError("Sessão inválida ou expirada. Entre novamente.", 401, "INVALID_TOKEN"));
  }
}