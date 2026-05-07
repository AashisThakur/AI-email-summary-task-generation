// import { useEffect, useState } from "react";
// import {
//   DndContext,
//   PointerSensor,
//   useSensor,
//   useSensors,
//   DragOverlay,
// } from "@dnd-kit/core";

// import { api } from "./services/api";
// import KanbanBoard from "./components/KanbanBoard";
// import TaskCard from "./components/TaskCard";

// export default function App() {
//   const [stages, setStages] = useState<any[]>([]);
//   const [activeTask, setActiveTask] = useState<any>(null); // 🔥 NEW

//   const sensors = useSensors(
//     useSensor(PointerSensor, {
//       activationConstraint: {
//         distance: 6,
//       },
//     }),
//   );

//   const fetchData = async () => {
//     const res = await api.get("/kanban");
//     setStages(res.data.stages);
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   // 🔥 detect which task is being dragged
//   const handleDragStart = (event: any) => {
//     const taskId = Number(event.active.id);

//     const found = stages.flatMap((s) => s.tasks).find((t) => t.id === taskId);

//     setActiveTask(found);
//   };

//   const handleDragEnd = async (event: any) => {
//     const { active, over } = event;
//     setActiveTask(null); // 🔥 reset overlay

//     if (!over) return;

//     const taskId = Number(active.id);
//     const newStageId = Number(over.id);

//     let movedTask: any = null;

//     const afterRemoval = stages.map((stage) => {
//       const found = stage.tasks.find((t: any) => t.id === taskId);
//       if (found) {
//         movedTask = found;
//         return {
//           ...stage,
//           tasks: stage.tasks.filter((t: any) => t.id !== taskId),
//         };
//       }
//       return stage;
//     });

//     const updated = afterRemoval.map((stage) => {
//       if (stage.id === newStageId) {
//         return {
//           ...stage,
//           tasks: [{ ...movedTask, stageId: newStageId }, ...stage.tasks],
//         };
//       }
//       return stage;
//     });

//     setStages(updated);

//     await api.patch(`/tasks/${taskId}`, {
//       stageId: newStageId,
//     });
//   };

//   return (
//     <DndContext
//       sensors={sensors}
//       onDragStart={handleDragStart} // 🔥 NEW
//       onDragEnd={handleDragEnd}
//     >
//       <KanbanBoard stages={stages} />

//       {/* 🔥 THIS IS WHERE DragOverlay GOES */}
//       <DragOverlay>
//         {activeTask ? <TaskCard task={activeTask} /> : null}
//       </DragOverlay>
//     </DndContext>
//   );
// }

import { useEffect, useState } from "react";
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from "@dnd-kit/core";

import { api } from "./services/api";
import KanbanBoard from "./components/KanbanBoard";
import TaskCard from "./components/TaskCard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

export default function App() {
  const [stages, setStages] = useState<any[]>([]);
  const [activeTask, setActiveTask] = useState<any>(null);
  const [isSignup, setIsSignup] = useState(false);

  const token = localStorage.getItem("token");

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    }),
  );

  const fetchData = async () => {
    const res = await api.get("/kanban");
    setStages(res.data.stages);
  };

  useEffect(() => {
    if (token) fetchData();
  }, [token]);

  // 🔥 AUTH CHECK
  if (!token) {
    return isSignup ? (
      <Signup onSwitch={() => setIsSignup(false)} />
    ) : (
      <Login onSwitch={() => setIsSignup(true)} />
    );
  }

  // 🔥 DRAG START
  const handleDragStart = (event: any) => {
    const taskId = Number(event.active.id);

    const found = stages.flatMap((s) => s.tasks).find((t) => t.id === taskId);

    setActiveTask(found);
  };

  // 🔥 DRAG END
  const handleDragEnd = async (event: any) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    const taskId = Number(active.id);
    const newStageId = Number(over.id);

    let movedTask: any = null;

    const afterRemoval = stages.map((stage) => {
      const found = stage.tasks.find((t: any) => t.id === taskId);
      if (found) {
        movedTask = found;
        return {
          ...stage,
          tasks: stage.tasks.filter((t: any) => t.id !== taskId),
        };
      }
      return stage;
    });

    const updated = afterRemoval.map((stage) => {
      if (stage.id === newStageId) {
        return {
          ...stage,
          tasks: [{ ...movedTask, stageId: newStageId }, ...stage.tasks],
        };
      }
      return stage;
    });

    setStages(updated);

    await api.patch(`/tasks/${taskId}`, {
      stageId: newStageId,
    });
  };

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <KanbanBoard stages={stages} />

      <DragOverlay>
        {activeTask ? <TaskCard task={activeTask} /> : null}
      </DragOverlay>
    </DndContext>
  );
}