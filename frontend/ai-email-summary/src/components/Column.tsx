import { useDroppable } from "@dnd-kit/core";
import TaskCard from "./TaskCard";

export default function Column({ stage }: any) {
  const { setNodeRef } = useDroppable({
    id: String(stage.id),
  });

  return (
    <div
      ref={setNodeRef}
      style={{
        minHeight: "300px",
        background: "#f4f4f4",
        padding: "10px",
        width: "300px",
        borderRadius: "10px",
      }}
    >
      <h3>{stage.name}</h3>

      {stage.tasks.map((task: any) => (
        <TaskCard
          key={task.id}
          task={task}
          onClick={(task: any) => console.log("Clicked:", task)}
        />
      ))}
    </div>
  );
}
