import { useEffect, useState } from "react";
import { DndContext } from "@dnd-kit/core";
import { api } from "./services/api";
import KanbanBoard from "./components/KanbanBoard";

export default function App() {
  const [stages, setStages] = useState<any[]>([]);

  const fetchData = async () => {
    const res = await api.get("/kanban");
    setStages(res.data.stages);
  };

  useEffect(() => {
    fetchData();
  }, []);

 const handleDragEnd = async (event: any) => {
   const { active, over } = event;
   if (!over) return;

   const taskId = Number(active.id);
   const newStageId = Number(over.id);

   let movedTask: any = null;

   // 🔥 STEP 1: remove task + capture it
   const stagesAfterRemoval = stages.map((stage) => {
     const found = stage.tasks.find((t) => t.id === taskId);

     if (found) {
       movedTask = found;

       return {
         ...stage,
         tasks: stage.tasks.filter((t) => t.id !== taskId),
       };
     }

     return stage;
   });

   if (!movedTask) {
     console.error("Task not found");
     return;
   }

   // 🔥 STEP 2: insert into new stage
   const updatedStages = stagesAfterRemoval.map((stage) => {
     if (stage.id === newStageId) {
       return {
         ...stage,
         tasks: [{ ...movedTask, stageId: newStageId }, ...stage.tasks],
       };
     }

     return stage;
   });

   // 🔥 optimistic update
   setStages(updatedStages);

   try {
     await api.patch(`/tasks/${taskId}`, {
       stageId: newStageId,
     });
   } catch (err) {
     console.error("API failed → rollback");
     fetchData();
   }
 };

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <KanbanBoard stages={stages} />
    </DndContext>
  );
}
