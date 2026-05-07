import "dotenv/config";

import express, { Request, Response } from "express";
import cors from "cors";
import emailRoutes from "./routes/email.js";
import kanbanRoutes from "./routes/kanban.js";
import taskRoutes from "./routes/task.js";
import authRoutes from "./routes/auth.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("API running 🚀");
});

app.use("/auth", authRoutes);
app.use("/email", emailRoutes);
app.use("/kanban", kanbanRoutes);
app.use("/tasks", taskRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
