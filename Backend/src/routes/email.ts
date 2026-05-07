import { Router, Request, Response } from "express";
import { processEmail } from "../services/aiService.js";
import { prisma } from "../lib/prisma.js";
import { authMiddleware } from "../middleware/auth.js";

const router = Router();

interface EmailRequest {
  content: string;
}

router.post(
  "/process",
  authMiddleware,
  async (req: Request & { userId?: number }, res: Response) => {
    try {
      const userId = req.userId!;
      const { content } = req.body;

      console.log("Received email:", content);

      if (!content) {
        return res.status(400).json({ error: "Email content is required" });
      }

      const aiResult = await processEmail(content);

      if (!aiResult || !Array.isArray(aiResult.tasks)) {
        return res.status(500).json({ error: "Invalid AI response" });
      }

      const todoStage = await prisma.stage.findFirst({
        where: {
          userId,
          name: "todo",
        },
      });

      if (!todoStage) {
        return res.status(500).json({ error: "Default stage not found" });
      }

      const email = await prisma.email.create({
        data: {
          content,
          summary: aiResult.summary,
          userId,
        },
      });

      const tasks = await Promise.all(
        aiResult.tasks.map((task) =>
          prisma.task.create({
            data: {
              title: task.title,
              emailId: email.id,
              userId,
              stageId: todoStage.id,
            },
          }),
        ),
      );

      res.json({ email, tasks });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to process email" });
    }
  },
);

export default router;
