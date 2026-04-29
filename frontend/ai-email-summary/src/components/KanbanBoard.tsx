import { useEffect, useState } from "react";
import { api } from "../services/api";
import Column from "./Column";

export default function KanbanBoard() {
  const [stages, setStages] = useState([]);

  const fetchData = async () => {
    const res = await api.get("/kanban");
    setStages(res.data.stages);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      {stages.map((stage: any) => (
        <Column key={stage.id} stage={stage} refresh={fetchData} />
      ))}
    </div>
  );
}
