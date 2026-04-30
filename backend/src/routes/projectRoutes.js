import express from "express";
import {
  createProject,
  deleteProject,
  getProjects,
  updateProject
} from "../controllers/projectController.js";
import { authMiddleware, roleMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(authMiddleware);
router.route("/").post(roleMiddleware("Admin"), createProject).get(getProjects);
router.route("/:id").put(roleMiddleware("Admin"), updateProject).delete(roleMiddleware("Admin"), deleteProject);

export default router;
