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
  };

  return (
    <div ref={setNodeRef} style={style}>
      {/* 🔥 Drag handle */}
      <div
        {...listeners}
        {...attributes}
        style={{
          cursor: "grab",
          marginBottom: "5px",
          fontSize: "12px",
          color: "gray",
        }}
      >
        Drag
      </div>

      {/* 🔥 Clickable content */}
      <div style={{ cursor: "pointer" }} onClick={() => onClick(task)}>
        {task.title}
      </div>
    </div>
  );
}
