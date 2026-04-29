import { useDraggable } from "@dnd-kit/core";

export default function TaskCard({ task, onClick }: any) {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: String(task.id),
    });

    const style = {
    transform: transform
        ? `translate(${transform.x}px, ${transform.y}px)`
        : undefined,
    background: "white",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "8px",
    cursor: "grab",
    };

    return (
    <div
        ref={setNodeRef}
        {...listeners}
        {...attributes}
        style={style}
        onClick={() => onClick(task)} // 🔥 ADD THIS
    >
        {task.title}
    </div>
    );
}
