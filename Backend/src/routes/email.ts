import { Router, Request, Response } from "express";
import { processEmail } from "../services/aiService.js";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

interface EmailRequest {
  content: string;
}

router.post("/process", async (req: Request<{}, {}, EmailRequest>, res: Response) => {
  try {
    const { content } = req.body;

    const aiResult = await processEmail(content);

    const email = await prisma.email.create({
      data: {
        content,
        summary: aiResult.summary,
      },
    });

    const tasks = await Promise.all(
      aiResult.tasks.map((task) =>
        prisma.task.create({
          data: {
            title: task.title,
            description: task.description,
            dueDate: task.due_date,
          },
        })
      )
    );

    res.json({ email, tasks });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to process email" });
  }
});

export default router;