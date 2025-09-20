import { Router } from "express";
import { createInteraction } from "../controllers/interactionController.js";

const router = Router();
router.post("/", createInteraction);

export default router;
