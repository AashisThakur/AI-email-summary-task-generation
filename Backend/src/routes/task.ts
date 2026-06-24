import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { authMiddleware } from "../middleware/auth.js";

const router = Router();

router.patch("/:id", authMiddleware, async (req: any, res) => {
  try {
    const { id } = req.params;

    const updated = await prisma.task.update({
      where: {
        id: Number(id),
      },
      data: req.body,
    });

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Failed to update task",
    });
  }
});

router.post("/", authMiddleware, async (req: any, res) => {
  const { title, description, stageId } = req.body;

  const task = await prisma.task.create({
    data: {
      title,
      description,
      stageId,
      userId: req.userId,
    },
  });

  res.json(task);
});

router.delete("/:id", authMiddleware, async (req: any, res) => {
  const id = Number(req.params.id);

  await prisma.task.delete({
    where: {
      id,
    },
  });

  res.json({
    success: true,
  });
});



export default router;
