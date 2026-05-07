import { useState } from "react";
import Column from "./Column";
import TaskModal from "./TaskModal";

export default function KanbanBoard({ stages }: any) {
  const [selectedTask, setSelectedTask] = useState(null);

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <h1 className="text-xl font-semibold mb-6 text-gray-800">
        📋 Task Board
      </h1>

      <div className="flex gap-6 overflow-x-auto p-6 min-h-screen bg-slate-950">
        {stages.map((stage) => (
          <Column key={stage.id} stage={stage} onTaskClick={setSelectedTask} />
        ))}
      </div>

      {selectedTask && (
        <TaskModal task={selectedTask} onClose={() => setSelectedTask(null)} />
      )}
    </div>
  );
}
