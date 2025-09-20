import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import articleRoutes from "./routes/articleRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import interactionRoutes from "./routes/interactionRoutes.js";

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.use("/articles", articleRoutes);
app.use("/users", userRoutes);
app.use("/interactions", interactionRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
