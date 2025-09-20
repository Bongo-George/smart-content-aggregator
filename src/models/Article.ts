import mongoose from "mongoose";

const ArticleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  author: { type: String, required: true },
  summary: { type: String, default: "" },
  tags: [String]
}, { timestamps: true });

export default mongoose.model("Article", ArticleSchema);
