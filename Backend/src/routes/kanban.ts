import { Router, Request, Response } from "express";
import { prisma } from "../lib/prisma.js";
import { authMiddleware } from "../middleware/auth.js";

const router = Router();

router.get("/", authMiddleware, async (req: Request, res: Response) => {
  try {
    const stages = await prisma.stage.findMany({
      where: {
        userId: req.userId,
      },
      include: {
        tasks: {
          include: {
            email: true,
          },
        },
      },
    });

    res.json({ stages });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch kanban data" });
  }
});

export default router;
