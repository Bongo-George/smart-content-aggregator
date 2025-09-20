import type { Request, Response } from "express";
import User from "../models/User.js";

export const createUser = async (req: Request, res: Response) => {
  try {
    const { username, interests } = req.body;
    const user = await User.create({ username, interests });
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ error: "Failed to create user" });
  }
};
