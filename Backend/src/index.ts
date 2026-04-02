import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import emailRoutes from "./routes/email.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("API running 🚀");
});

app.use("/email", emailRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});