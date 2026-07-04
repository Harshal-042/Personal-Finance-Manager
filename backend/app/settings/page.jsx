"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null); // { type, text }

  const [currentPass, setCurrentPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  /* -------- AUTH CHECK -------- */
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.replace("/login");
      return;
    }
    setLoading(false);
  }, [router]);

  /* -------- PASSWORD STRENGTH -------- */
  const hasLength = newPass.length >= 8;
  const hasNumber = /[0-9]/.test(newPass);
  const hasSpecial = /[^a-zA-Z0-9]/.test(newPass);

  const strengthScore =
    (hasLength ? 1 : 0) +
    (hasNumber ? 1 : 0) +
    (hasSpecial ? 1 : 0);

  const strength =
    strengthScore === 3
      ? "strong"
      : strengthScore === 2
      ? "medium"
      : "weak";

  const strengthColor =
    strength === "strong"
      ? "bg-green-500"
      : strength === "medium"
      ? "bg-yellow-400"
      : "bg-red-500";

  /* -------- CHANGE PASSWORD -------- */
  const changePassword = async () => {
    setMsg(null);

    if (!currentPass || !newPass || !confirmPass) {
      setMsg({ type: "error", text: "❌ Please fill all fields." });
      return;
    }

    if (newPass !== confirmPass) {
      setMsg({ type: "error", text: "❌ Passwords do not match." });
      return;
    }

    if (strength === "weak") {
      setMsg({
        type: "error",
        text: "⚠️ Password too weak. Use numbers & symbols.",
      });
      return;
    }

    setSaving(true);

    // 🔒 Backend API will go here later
    setTimeout(() => {
      setSaving(false);
      setMsg({ type: "success", text: "✅ Password updated successfully." });
      setCurrentPass("");
      setNewPass("");
      setConfirmPass("");
    }, 900);
  };

  /* -------- LOGOUT -------- */
  const logout = () => {
    localStorage.removeItem("token");
    router.replace("/login");
  };

  if (loading) return null;

  return (
    <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-xl p-8 space-y-8">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-black flex items-center gap-2">
          🔐 Account Security
        </h1>
        <p className="text-black mt-1">
          Protect your account and manage your password.
        </p>
      </div>

      {/* MESSAGE */}
      {msg && (
        <div
          className={`p-3 rounded-lg text-center font-semibold animate-fadeIn ${
            msg.type === "success"
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-700"
          }`}
        >
          {msg.text}
        </div>
      )}

      {/* PASSWORD SECTION */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-black flex items-center gap-2">
          🛡️ Change Password
        </h2>

        <input
          type="password"
          placeholder="Current Password"
          className="w-full p-2.5 border rounded-lg text-black focus:ring-2 focus:ring-blue-500"
          value={currentPass}
          onChange={(e) => setCurrentPass(e.target.value)}
        />

        <input
          type="password"
          placeholder="New Password"
          className="w-full p-2.5 border rounded-lg text-black focus:ring-2 focus:ring-blue-500"
          value={newPass}
          onChange={(e) => setNewPass(e.target.value)}
        />

        {/* STRENGTH BAR */}
        <div>
          <div className="flex justify-between text-sm font-semibold text-black mb-1">
            <span>Password Strength</span>
            <span className="uppercase">{strength}</span>
          </div>

          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${strengthColor}`}
              style={{ width: `${(strengthScore / 3) * 100}%` }}
            />
          </div>
        </div>

        <input
          type="password"
          placeholder="Confirm New Password"
          className="w-full p-2.5 border rounded-lg text-black focus:ring-2 focus:ring-blue-500"
          value={confirmPass}
          onChange={(e) => setConfirmPass(e.target.value)}
        />

        <button
          onClick={changePassword}
          disabled={saving}
          className={`w-full py-2 rounded-xl font-semibold text-white shadow-md transition-all
            ${
              saving
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 hover:shadow-lg"
            }`}
        >
          {saving ? "Updating…" : "Update Password"}
        </button>
      </div>

      {/* DANGER ZONE */}
      <div className="border-t pt-6 space-y-3">
        <h2 className="text-lg font-semibold text-red-600 flex items-center gap-2">
          ⚠️ Danger Zone
        </h2>

        <button
          onClick={logout}
          className="w-full py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold shadow-md hover:shadow-lg transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
