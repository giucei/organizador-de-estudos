import { Router } from "express";
import * as taskController from "../controllers/task.controller.js";
import { authenticate } from "../middlewares/authenticate.js";
import { validate } from "../middlewares/validate.js";
import { idParamSchema, taskCreateSchema, taskQuerySchema, taskStatusSchema, taskUpdateSchema } from "../utils/validation.js";

const router = Router();
router.use(authenticate);
router.get("/", validate({ query: taskQuerySchema }), taskController.list);
router.post("/", validate({ body: taskCreateSchema }), taskController.create);
router.get("/:id", validate({ params: idParamSchema }), taskController.get);
router.put("/:id", validate({ params: idParamSchema, body: taskUpdateSchema }), taskController.update);
router.patch("/:id", validate({ params: idParamSchema, body: taskUpdateSchema }), taskController.update);
router.patch("/:id/status", validate({ params: idParamSchema, body: taskStatusSchema }), taskController.updateStatus);
router.delete("/:id", validate({ params: idParamSchema }), taskController.remove);

export default router;