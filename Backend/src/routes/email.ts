import { Router, Request, Response } from "express";
import { processEmail } from "../services/aiService.js";
import { prisma } from "../lib/prisma.js";

const router = Router();

interface EmailRequest {
  content: string;
}

router.post(
  "/process",
  async (req: Request<{}, {}, EmailRequest>, res: Response) => {
    try {
      const { content } = req.body;
      console.log("Received email content:", content);

      if (!content) {
        return res.status(400).json({ error: "Email content is required" });
      }

      const aiResult = await processEmail(content);
      console.log("AI processing result:", aiResult);

      if (!aiResult || !Array.isArray(aiResult.tasks)) {
        return res.status(500).json({ error: "Invalid AI response" });
      }

     const email = await prisma.email.create({
        data: {
          content,
          summary: aiResult.summary,
        },
      });
      // await prisma.stage.createMany({
      //   data: [
      //     { name: "todo" },
      //     { name: "in_progress" },
      //     { name: "done" },
      //   ],
      // });
      const tasks = await Promise.all(
        aiResult.tasks.map((task) =>
          prisma.task.create({
            data: {
              title: task.title,
              emailId: email.id,
              status: "pending",
              stageId: 1,
            },
          }),
        ),
      );

      const result = { email, tasks };

      res.json(result);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to process email" });
    }
  },
);

export default router;
