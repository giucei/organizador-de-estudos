import { Router } from "express";
import * as subjectController from "../controllers/subject.controller.js";
import { authenticate } from "../middlewares/authenticate.js";
import { validate } from "../middlewares/validate.js";
import { idParamSchema, subjectCreateSchema, subjectUpdateSchema } from "../utils/validation.js";

const router = Router();
router.use(authenticate);
router.get("/", subjectController.list);
router.post("/", validate({ body: subjectCreateSchema }), subjectController.create);
router.get("/:id", validate({ params: idParamSchema }), subjectController.get);
router.put("/:id", validate({ params: idParamSchema, body: subjectUpdateSchema }), subjectController.update);
router.delete("/:id", validate({ params: idParamSchema }), subjectController.remove);

export default router;