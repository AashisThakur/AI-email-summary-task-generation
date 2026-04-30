import Column from "./Column";
import TaskModal from "./TaskModal";
import { useState } from "react";

export default function KanbanBoard({ stages }: any) {
  const [selectedTask, setSelectedTask] = useState(null);

  return (
    <div>
      <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
        {stages.map((stage: any) => (
          <Column key={stage.id} stage={stage} onTaskClick={setSelectedTask} />
        ))}
      </div>

      {selectedTask && (
        <TaskModal task={selectedTask} onClose={() => setSelectedTask(null)} />
      )}
    </div>
  );
}
