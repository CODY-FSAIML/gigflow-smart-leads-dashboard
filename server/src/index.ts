import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import testRoutes from "./routes/test.routes";
import leadRoutes from "./routes/lead.routes";
import { connectDB } from "./config/db";
import authRoutes from "./routes/auth.routes";
import userRoutes from "./routes/user.routes";

dotenv.config();

const app = express();

const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

connectDB();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      process.env.CLIENT_URL!,
    ],

    credentials: true,
  })
);
app.use(express.json());

app.get("/", (_, res) => {
  res.send("API Running");
});
app.get("/health", (_, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/test", testRoutes);
app.use("/api/leads", leadRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
