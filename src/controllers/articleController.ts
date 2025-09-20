import type { Request, Response } from "express";
import mongoose from "mongoose";
import Article from "../models/Article.js";
import { generateSummary } from "../services/summaryService.js";

export const createArticle = async (req: Request, res: Response) => {
  try {
    let { title, content, author, summary, tags } = req.body;

    if (!summary || summary.trim() === "") {
      summary = await generateSummary(content);
    }

    const article = await Article.create({ title, content, author, summary, tags });
    res.status(201).json(article);
  } catch (err) {
    res.status(500).json({ error: "Failed to create article" });
  }
};

export const getArticles = async (req: Request, res: Response) => {
  const limit = parseInt(req.query.limit as string) || 10;
  const offset = parseInt(req.query.offset as string) || 0;
  const articles = await Article.find().skip(offset).limit(limit);
  res.json(articles);
};

export const getArticleById = async (req: Request, res: Response) => {
  const id = req.params.id ?? "";
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: "Invalid article ID" });
  }
  const article = await Article.findById(id);
  if (!article) return res.status(404).json({ error: "Article not found" });
  res.json(article);
};
