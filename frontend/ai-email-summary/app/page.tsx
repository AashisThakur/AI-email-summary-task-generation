"use client";
import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [result, setResult] = useState(null);

  const handleProcess = async () => {
    const res = await fetch("http://localhost:5000/email/process", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ content: email }),
    });

    const data = await res.json();
    setResult(data);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Email → Tasks AI</h1>

      <textarea
        rows={10}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={handleProcess}>Process</button>

      {result && (
        <>
          <h2>Summary</h2>
          <p>{result.email.summary}</p>

          <h2>Tasks</h2>
          {result.tasks.map((task, i) => (
            <div key={i}>
              <p>{task.title}</p>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
