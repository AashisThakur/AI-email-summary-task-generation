import { useDroppable } from "@dnd-kit/core";
import TaskCard from "./TaskCard";

export default function Column({ stage, onTaskClick }: any) {
  const { setNodeRef, isOver } = useDroppable({
    id: String(stage.id),
  });

  const title = stage.name
    .replaceAll("_", " ")
    .replace(/\b\w/g, (c: string) => c.toUpperCase());

  return (
    <div
      ref={setNodeRef}
      className={`
        w-80
        flex-shrink-0
        bg-white
        rounded-2xl
        border
        border-slate-200
        shadow-sm
        transition
        min-h-[600px]
        ${isOver ? "ring-2 ring-blue-400" : ""}
      `}
    >
      <div className="p-4 border-b border-slate-100 flex justify-between items-center">
        <h2 className="font-semibold text-slate-800">
          {title}
        </h2>

        <span className="px-2 py-1 text-sm rounded-lg bg-slate-100 text-slate-600">
          {stage.tasks.length}
        </span>
      </div>

      <div className="p-4 space-y-3">
        {stage.tasks.map((task: any) => (
          <TaskCard
            key={task.id}
            task={task}
            onClick={onTaskClick}
          />
        ))}
      </div>
    </div>
  );
}