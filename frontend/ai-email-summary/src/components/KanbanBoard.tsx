import { useState } from "react";
import Column from "./Column";
import TaskModal from "./TaskModal";
import { api } from "../services/api";
import CreateTaskModal from "./CreateTaskModal";

export default function KanbanBoard({ stages }: any) {
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [emailContent, setEmailContent] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const generateTasks = async () => {
    try {
      await api.post("/email/process", {
        content: emailContent,
      });

      window.location.reload();
    } catch (err) {
      console.error(err);
    }
  };


  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              TaskFlow
            </h1>

            <p className="text-slate-500 text-sm">
              AI Powered Email Task Manager
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowCreateModal(true)}
              className="
    bg-blue-600
    text-white
    px-4
    py-2
    rounded-xl
  "
            >
              + New Task
            </button>

            <button
              onClick={() => {
                localStorage.removeItem("token");
                window.location.reload();
              }}
              className="
          border
          border-slate-200
          px-4
          py-2
          rounded-xl
          hover:bg-slate-50
        "
            >
              Logout
            </button>
          </div>
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-8 pt-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8">
          <h2 className="text-lg font-semibold mb-2">
            Generate Tasks From Email
          </h2>

          <p className="text-slate-500 mb-4">
            Paste an email and let AI create tasks automatically.
          </p>

          <textarea
            value={emailContent}
            onChange={(e) => setEmailContent(e.target.value)}
            className="
    w-full
    min-h-[140px]
    border
    border-slate-200
    rounded-xl
    p-4
  "
            placeholder="Paste email here..."
          />

          <button
            onClick={generateTasks}
            className="
    mt-4
    bg-blue-600
    text-white
    px-5
    py-2
    rounded-xl
  "
          >
            Generate Tasks
          </button>
        </div>
      </div>

      <div className="px-8 py-8">
        <div className="flex gap-6 overflow-x-auto pb-6">
          {stages.map((stage: any) => (
            <Column
              key={stage.id}
              stage={stage}
              onTaskClick={setSelectedTask}
            />
          ))}
        </div>
      </div>
      {selectedTask && (
        <TaskModal
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
          onRefresh={() => window.location.reload()}
        />
      )}
      {showCreateModal && (
        <CreateTaskModal
          onClose={() => setShowCreateModal(false)}
        />
      )}
    </div>
  );
}