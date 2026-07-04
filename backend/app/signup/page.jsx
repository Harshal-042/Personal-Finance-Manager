"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "../api/api";

export default function SignupPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPass) {
      setError("Passwords do not match.");
      return;
    }

    const res = await api.post("/api/auth/register", {
      username,
      email,
      password,
    });

    if (!res || res.__error) {
      setError(res?.data?.error || "Signup failed. Try again.");
      return;
    }

    setSuccess("Account created successfully! Redirecting...");

    setTimeout(() => {
      router.push("/login");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-white px-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-8 border border-black">
        <h1 className="text-2xl font-bold text-black text-center mb-2">
          Create Your Account
        </h1>

        <p className="text-base text-black text-center mb-4">
          Start managing your finances smarter.
        </p>

        {error && (
          <div className="mb-4 p-3 bg-red-200 text-red-900 rounded-lg text-center font-semibold">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-4 p-3 bg-green-200 text-green-900 rounded-lg text-center font-semibold">
            {success}
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-black mb-1">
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
            <label className="block text-sm font-bold text-black mb-1">
              Email Address
            </label>
            <input
              type="email"
              className="w-full p-2.5 border border-black rounded-lg text-black"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-black mb-1">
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

          <div>
            <label className="block text-sm font-bold text-black mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              className="w-full p-2.5 border border-black rounded-lg text-black"
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl"
          >
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-black">
          Already have an account?{" "}
          <a href="/login" className="text-blue-600 font-bold hover:underline">
            Log In
          </a>
        </p>
      </div>
    </div>
  );
}
