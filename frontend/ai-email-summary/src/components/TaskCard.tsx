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
    opacity: isDragging ? 0 : 1, // 🔥 KEY FIX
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
        rounded-lg 
        p-3 
        shadow-sm 
        hover:shadow-md 
        transition 
        cursor-pointer
        border border-gray-200
      "
    >
      <p className="text-sm font-medium text-gray-800">{task.title}</p>

      <div
        className="
    bg-slate-800
    rounded-xl
    p-4
    mb-3
    cursor-grab
    hover:scale-[1.02]
    transition
  "
      >
        <span>#{task.id}</span>
        <span className="bg-blue-100 text-blue-600 px-2 py-0.5 rounded">
          Task
        </span>
      </div>
    </div>
  );
}
