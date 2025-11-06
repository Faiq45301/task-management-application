// src/routes/tasks.routes.js
import express from "express";
import { TaskController } from "../controllers/tasks.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { validateTaskInput } from "../middlewares/validate.middleware.js";

const router = express.Router();

// all endpoints require auth
router.use(verifyToken);

// CRUD
router.post("/", validateTaskInput, TaskController.create);
router.put("/:id", validateTaskInput, TaskController.update);
router.delete("/:id", TaskController.remove);

// toggle completion
router.patch("/:id/complete", TaskController.toggleComplete);

// get tasks by simple date
router.get("/", TaskController.getByDate); // expects ?date=YYYY-MM-DD
// custom range
router.get("/range", TaskController.getRange); // ?start=&end=
// convenience weekly / monthly
router.get("/weekly", TaskController.getWeekly);
router.get("/monthly", TaskController.getMonthly);

// category endpoints
router.get("/category/:category", TaskController.getCategory);
router.get("/category/:category/range", TaskController.getCategory);

// summary and trends
router.get("/summary", TaskController.getSummary);
router.get("/trends", TaskController.getTrends);

export default router;
