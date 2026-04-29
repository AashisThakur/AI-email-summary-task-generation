import KanbanBoard from "./components/KanbanBoard";
import { api } from "./services/api";
import { DndContext } from "@dnd-kit/core";

const SafeDndContext: any = DndContext;

export default function App() {
 const handleDragEnd = async (event: any) => {
      const { active, over } = event;

      if (!over) return;

      const taskId = Number(active.id);
      const newStageId = Number(over.id);

      console.log("Dragging:", taskId, "→", newStageId);

      try {
        await api.patch(`/tasks/${taskId}`, {
          stageId: newStageId,
        });

        // instead of reload
        window.location.reload();
      } catch (err) {
        console.error("Update failed", err);
      }
  };

  return (
    <SafeDndContext onDragEnd={handleDragEnd}>
      <KanbanBoard />
    </SafeDndContext>
  );
}