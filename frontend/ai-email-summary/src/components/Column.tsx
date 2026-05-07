import { useDroppable } from "@dnd-kit/core";
import TaskCard from "./TaskCard";

export default function Column({ stage, onTaskClick }: any) {
  const { setNodeRef } = useDroppable({
    id: String(stage.id),
  });

  return (
    <div
      ref={setNodeRef}
      className="
    w-80
    shrink-0
    rounded-2xl
    bg-slate-900
    border border-slate-800
    p-4
    min-h-[600px]
  "
    >
      <div className="flex justify-between items-center mb-3">
        <h2 className="font-semibold text-gray-700 capitalize">{stage.name}</h2>
        <span className="text-xs bg-gray-300 px-2 py-1 rounded">
          {stage.tasks.length}
        </span>
      </div>

      <div className="space-y-3">
        {stage.tasks.map((task: any) => (
          <TaskCard key={task.id} task={task} onClick={onTaskClick} />
        ))}
      </div>
    </div>
  );
}
