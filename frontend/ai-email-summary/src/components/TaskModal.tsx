export default function TaskModal({ task, onClose }: any) {
  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="bg-white w-[600px] rounded-xl p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-semibold mb-4">{task.title}</h2>

        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-500">Summary</h4>
          <p className="text-gray-700">{task.email.summary}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-500">Full Email</h4>
          <p className="text-gray-600 text-sm leading-relaxed">
            {task.email.content}
          </p>
        </div>

        <button
          onClick={onClose}
          className="mt-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Close
        </button>
      </div>
    </div>
  );
}
