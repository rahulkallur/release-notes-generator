import { Router } from "express";
import { releaseNotesController } from "../controllers/releaseNotesController.js";

export const notesRouter = Router();

notesRouter.get("/getReleaseNotes", releaseNotesController);
