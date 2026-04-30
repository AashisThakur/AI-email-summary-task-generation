export default function TaskModal({ task, onClose }: any) {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          width: "500px",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>{task.title}</h2>

        <h4>Summary:</h4>
        <p>{task.email.summary}</p>

        <h4>Full Email:</h4>
        <p>{task.email.content}</p>

        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}