import { useState } from "react";
import { api } from "../services/api";

interface Props {
    onGenerated: () => void;
}

export default function EmailGenerator({ onGenerated }: Props) {
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);

    const generateTasks = async () => {
        if (!content.trim()) return;

        try {
            setLoading(true);

            await api.post("/email/process", {
                content,
            });

            setContent("");
            onGenerated();
        } catch (err) {
            console.error(err);
            alert("Failed to generate tasks");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-8 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
                Generate Tasks From Email
            </h2>

            <p className="text-slate-500 text-sm mb-4">
                Paste an email and let AI extract actionable tasks.
            </p>

            <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Paste email here..."
                className="w-full border border-slate-200 rounded-xl p-4 min-h-[140px] focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
                onClick={generateTasks}
                disabled={loading}
                className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 transition"
            >
                {loading ? "Generating..." : "Generate Tasks"}
            </button>
        </div>
    );
}