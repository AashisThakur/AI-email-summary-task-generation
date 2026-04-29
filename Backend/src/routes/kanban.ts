import { Router, Request, Response } from "express";
import { prisma } from "../lib/prisma.js";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  try {
    const stages = await prisma.stage.findMany({
      include: {
        tasks: {
          include: {
            email: true, // so you can show email content later
          },
          orderBy: {
            createdAt: "desc",
          },
        },
      },
      orderBy: {
        id: "asc",
      },
    });

    res.json({ stages });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch kanban data" });
  }
});

export default router;
