import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { authMiddleware } from "../middleware/auth.js";

const router = Router();

router.patch("/:id",authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { stageId } = req.body;

    console.log("Updating task:", id, "→ stage:", stageId);

    const updated = await prisma.task.update({
     where: {
        id: Number(id),
        userId: req.userId,
      },
      data: {
        stageId: Number(stageId),
      },
    });

    res.json(updated);
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ error: "Failed to update task" });
  }
});

export default router;
