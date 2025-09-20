import type { Request, Response } from "express";
import Interaction from "../models/Interaction.js";

export const createInteraction = async (req: Request, res: Response) => {
  try {
    const { user_id, article_id, interaction_type } = req.body;
    const interaction = await Interaction.create({ user_id, article_id, interaction_type });
    res.status(201).json(interaction);
  } catch (err) {
    res.status(500).json({ error: "Failed to record interaction" });
  }
};
