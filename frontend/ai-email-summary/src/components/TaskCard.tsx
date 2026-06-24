import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

export default function TaskCard({ task, onClick }: any) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: String(task.id),
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      style={style}
      onClick={() => onClick(task)}
      className="
        bg-white
        border
        border-slate-200
        rounded-xl
        p-4
        shadow-sm
        hover:shadow-md
        hover:-translate-y-0.5
        transition-all
        cursor-pointer
      "
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-slate-900">
            {task.title}
          </h3>

          <p className="text-xs text-slate-500 mt-2">
            Created from email
          </p>
        </div>

        <span className="text-xs text-slate-400">
          #{task.id}
        </span>
      </div>

      <div className="mt-4 flex justify-between items-center">
        <span
          className="
      bg-blue-50
      text-blue-600
      px-2
      py-1
      rounded-full
      text-xs
      font-medium
    "
        >
          TODO
        </span>

        <div className="flex gap-2">
          <button
            className="
        text-slate-400
        hover:text-blue-600
      "
          >
            ✏️
          </button>

          <button
            className="
        text-slate-400
        hover:text-red-600
      "
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
}