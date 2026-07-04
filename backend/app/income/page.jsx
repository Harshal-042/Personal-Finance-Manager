"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "../api/api";

const INCOME_CATEGORIES = [
  "Salary",
  "Bonus",
  "Business",
  "Freelancing",
  "Interest",
  "Dividends",
  "Rental Income",
  "Commission",
  "Gift",
  "Other Income",
];

export default function IncomePage() {
  const router = useRouter();

  const [amt, setAmt] = useState("");
  const [desc, setDesc] = useState("");
  const [cat, setCat] = useState("Salary");
  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10)
  );

  const [err, setErr] = useState(null);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [recentIncome, setRecentIncome] = useState([]);

  // 🔔 Toast helper
  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  // 📥 Load latest 5 income
  const loadRecentIncome = async () => {
    const res = await api.get("/api/transactions");

    if (res?.__unauthorized) {
      router.replace("/login");
      return;
    }

    if (Array.isArray(res)) {
      const latest = res
        .filter((t) => t.type === "Income")
        .slice(-5)
        .reverse();

      setRecentIncome(latest);
    }
  };

  useEffect(() => {
    loadRecentIncome();
  }, []);

  // ➕ Submit income
  const handleSubmit = async () => {
    setErr(null);

    if (!amt || isNaN(Number(amt)) || Number(amt) <= 0) {
      setErr("Enter a valid amount");
      return;
    }

    if (!desc.trim()) {
      setErr("Description is required");
      return;
    }

    setLoading(true);

    const res = await api.post("/api/transactions", {
      date,
      desc,
      amt: Number(amt),
      type: "Income",
      cat,
    });

    setLoading(false);

    if (res?.__unauthorized) {
      router.replace("/login");
      return;
    }

    if (res?.__error) {
      setErr(res?.data?.error || "Failed to add income");
      return;
    }

    showToast("Income added successfully");

    // reset form
    setAmt("");
    setDesc("");
    setCat("Salary");
    setDate(new Date().toISOString().slice(0, 10));

    // refresh RHS
    loadRecentIncome();
  };

  return (
    <>
      {/* TOAST */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 bg-green-600 text-white px-6 py-4 rounded-xl shadow-lg font-bold">
          {toast}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT: FORM */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow p-8">
          <h1 className="text-2xl font-bold text-black mb-4">
            Add Income
          </h1>

          {err && (
            <div className="text-red-600 font-bold mb-3">
              {err}
            </div>
          )}

          <div className="space-y-5">
            <div>
              <label className="block font-bold text-black mb-1">
                AMOUNT
              </label>
              <input
                type="number"
                value={amt}
                onChange={(e) => setAmt(e.target.value)}
                className="w-full px-4 py-2 border border-black rounded-lg text-black"
              />
            </div>

            <div>
              <label className="block font-bold text-black mb-1">
                SOURCE / DESCRIPTION
              </label>
              <input
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="w-full px-4 py-2 border border-black rounded-lg text-black"
              />
            </div>

            <div>
              <label className="block font-bold text-black mb-1">
                CATEGORY
              </label>
              <select
                value={cat}
                onChange={(e) => setCat(e.target.value)}
                className="w-full px-4 py-2 border border-black rounded-lg text-black"
              >
                {INCOME_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-black mb-1">
                DATE
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-2 border border-black rounded-lg text-black"
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Saving..." : "Submit"}
            </button>
          </div>
        </div>

        {/* RIGHT: RECENT INCOME */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-bold text-black mb-4">
            Recent Income
          </h2>

          {recentIncome.length === 0 ? (
            <p className="text-black">No income added yet.</p>
          ) : (
            <ul className="space-y-3">
              {recentIncome.map((i) => (
                <li
                  key={i.id}
                  className="flex justify-between items-center"
                >
                  <div>
                    <p className="font-bold text-black">
                      {i.desc}
                    </p>
                    <p className="text-sm text-black">
                      {i.cat} • {i.date}
                    </p>
                  </div>

                  <span className="font-bold text-green-600">
                    ₹{i.amt}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}
