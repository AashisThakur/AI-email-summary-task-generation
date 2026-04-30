import { useDroppable } from "@dnd-kit/core";
import TaskCard from "./TaskCard";

export default function Column({ stage, onTaskClick }: any) {
  const { setNodeRef } = useDroppable({
    id: String(stage.id),
  });

  return (
    <div
      ref={setNodeRef}
      style={{
        background: "#f4f4f4",
        padding: "10px",
        width: "300px",
        borderRadius: "10px",
        minHeight: "300px",
      }}
    >
      <h3>{stage.name}</h3>

      {stage.tasks.map((task: any) => (
        <TaskCard key={task.id} task={task} onClick={onTaskClick} />
      ))}
    </div>
  );
}
