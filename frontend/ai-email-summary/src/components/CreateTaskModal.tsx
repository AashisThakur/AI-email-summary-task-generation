import { useState } from "react";
import { api } from "../services/api";

export default function CreateTaskModal({
    onClose,
}: any) {
    const [title, setTitle] = useState("");

    const createTask = async () => {
        await api.post("/tasks", {
            title,
            stageId: 1,
        });

        window.location.reload();
    };

    return (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
            <div className="bg-white p-6 rounded-xl w-[500px]">
                <h2 className="text-xl font-semibold mb-4">
                    Create Task
                </h2>

                <input
                    value={title}
                    onChange={(e) =>
                        setTitle(e.target.value)
                    }
                    placeholder="Task title"
                    className="w-full border p-3 rounded-lg"
                />

                <div className="flex justify-end gap-3 mt-6">
                    <button
                        onClick={onClose}
                        className="border px-4 py-2 rounded-lg"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={createTask}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                    >
                        Create
                    </button>
                </div>
            </div>
        </div>
    );
}