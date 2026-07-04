"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "../api/api";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const res = await api.post("/api/auth/login", {
      username,
      password,
    });

    // ❌ backend error
    if (!res || res.__error) {
      setError(res?.data?.error || "Invalid username or password.");
      return;
    }

    const token = res.token;

    // ❌ safety check
    if (!token) {
      setError("Login failed: token not received.");
      return;
    }

    // ✅ STORE TOKEN ONLY
    localStorage.setItem("token", token);

    // ✅ redirect
    router.replace("/");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-white px-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-8 border border-black/10">

        <h1 className="text-2xl font-bold text-black text-center mb-2">
          Welcome Back
        </h1>

        <p className="text-base text-black text-center mb-4">
          Log in to continue managing your finances.
        </p>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-200 text-red-800 text-center font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">

          <div>
            <label className="block text-sm font-semibold text-black mb-1">
              Username
            </label>
            <input
              className="w-full p-2.5 border border-black rounded-lg text-black"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-black mb-1">
              Password
            </label>
            <input
              type="password"
              className="w-full p-2.5 border border-black rounded-lg text-black"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-700"
          >
            Log In
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-black">
          New here?{" "}
          <a href="/signup" className="text-blue-600 font-semibold hover:underline">
            Create a free account
          </a>
        </p>

      </div>
    </div>
  );
}
