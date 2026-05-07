import { useState } from "react";
import { api } from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    const res = await api.post("/auth/login", { email, password });

    localStorage.setItem("token", res.data.token);
    window.location.reload();
  };

  return (
    <div className="flex h-screen items-center justify-center bg-slate-950">
      <div className="bg-slate-900 p-6 rounded-xl w-80">
        <h2 className="text-xl mb-4">Login</h2>

        <input
          className="w-full mb-3 p-2 bg-slate-800"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full mb-3 p-2 bg-slate-800"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full bg-blue-500 p-2 rounded" onClick={login}>
          Login
        </button>
      </div>
    </div>
  );
}
