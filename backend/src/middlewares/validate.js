import { AppError } from "../utils/app-error.js";

export function validate({ body, params, query } = {}) {
  return (req, res, next) => {
    const parsed = {};
    for (const [part, schema] of Object.entries({ body, params, query })) {
      if (!schema) continue;
      const result = schema.safeParse(req[part]);
      if (!result.success) {
        const message = result.error.issues.map((issue) => issue.message).join(" ");
        return next(new AppError(message, 400, "VALIDATION_ERROR"));
      }
      parsed[part] = result.data;
    }
    req.validated = parsed;
    next();
  };
}