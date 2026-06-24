import { useState } from "react";
import { api } from "../services/api";

export default function TaskModal({
  task,
  stages,
  onClose,
  onRefresh,
}: any) {
  const [title, setTitle] = useState(task?.title || "");
  const [description, setDescription] = useState(
    task?.description || ""
  );

  const save = async () => {
    await api.patch(`/tasks/${task.id}`, {
      title,
      description,
    });

    onRefresh();
    onClose();
  };

  const remove = async () => {
    await api.delete(`/tasks/${task.id}`);

    onRefresh();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
      <div className="bg-white rounded-2xl w-[600px] p-6 shadow-xl">
        <h2 className="text-xl font-semibold mb-4">
          Task Details
        </h2>

        <input
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          className="w-full border p-3 rounded-lg mb-4"
        />

        <textarea
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
          rows={6}
          className="w-full border p-3 rounded-lg"
        />

        <div className="flex justify-between mt-6">
          <button
            onClick={remove}
            className="bg-red-500 text-white px-4 py-2 rounded-lg"
          >
            Delete
          </button>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="border px-4 py-2 rounded-lg"
            >
              Cancel
            </button>

            <button
              onClick={save}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
