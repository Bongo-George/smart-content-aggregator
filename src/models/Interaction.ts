import mongoose from "mongoose";

const InteractionSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  article_id: { type: mongoose.Schema.Types.ObjectId, ref: "Article", required: true },
  interaction_type: { type: String, enum: ["view", "like"], required: true }
}, { timestamps: true });

export default mongoose.model("Interaction", InteractionSchema);
