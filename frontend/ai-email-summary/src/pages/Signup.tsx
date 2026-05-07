import { useState } from "react";
import { api } from "../services/api";

export default function Signup({ onSwitch }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    try {
      const res = await api.post("/auth/signup", { email, password });

      localStorage.setItem("token", res.data.token);
      window.location.reload();
    } catch (err) {
      alert("Signup failed");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-slate-950">
      <div className="bg-slate-900 p-6 rounded-xl w-80">
        <h2 className="text-xl mb-4">Signup</h2>

        <input
          className="w-full mb-3 p-2 bg-slate-800"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full mb-3 p-2 bg-slate-800"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="w-full bg-green-500 p-2 rounded"
          onClick={handleSignup}
        >
          Signup
        </button>

        <p className="mt-3 text-sm text-center">
          Already have an account?{" "}
          <span className="text-blue-400 cursor-pointer" onClick={onSwitch}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
