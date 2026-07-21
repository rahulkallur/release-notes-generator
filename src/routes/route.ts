import { Router } from "express";
import { notesRouter } from "./notesRoutes.js";
import { healthController } from "../controllers/healthController.js";

export const router = Router();

// Health Check
router.get("/health", healthController);
router.use("/notes", notesRouter);
