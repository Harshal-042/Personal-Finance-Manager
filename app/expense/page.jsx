"use client";

import { useEffect, useState } from "react";
import api from "../api/api";

export default function ExpensePage() {
  const [amt, setAmt] = useState("");
  const [src, setSrc] = useState("");
  const [cat, setCat] = useState("");
  const [cats, setCats] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const [recent, setRecent] = useState([]);
  const [toast, setToast] = useState(null);
  const [error, setError] = useState(null);

  // ---------------- LOAD EXPENSE CATEGORIES ----------------
  const loadCategories = async () => {
    const res = await api.get("/api/categories?type=Expense");

    if (res?.__error) {
      setError("Failed to load categories");
      return;
    }

    if (Array.isArray(res) && res.length > 0) {
      setCats(res);
      setCat(res[0].name);
    } else {
      setError("No expense categories found");
    }
  };

  // ---------------- LOAD RECENT EXPENSES (LATEST 5) ----------------
  const loadRecent = async () => {
    const res = await api.get("/api/transactions");
    if (!Array.isArray(res)) return;

    const expenses = res
      .filter((t) => t.type === "Expense")
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);

    setRecent(expenses);
  };

  useEffect(() => {
    loadCategories();
    loadRecent();
  }, []);

  // ---------------- TOAST ----------------
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  // ---------------- ADD EXPENSE ----------------
  const addExpense = async () => {
    setError(null);

    if (!amt || !src || !cat) {
      setError("All fields are required");
      return;
    }

    const res = await api.post("/api/transactions", {
      date,
      desc: src,
      cat,
      amt: Number(amt),
      type: "Expense",
    });

    if (res?.__error) {
      setError(res.data?.error || "Failed to add expense");
      return;
    }

    showToast("✔ Expense added successfully");

    setAmt("");
    setSrc("");
    setDate(new Date().toISOString().slice(0, 10));

    loadRecent();
  };

  return (
    <>
      {/* TOAST */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 bg-green-600 text-white px-6 py-4 rounded-xl shadow-lg font-semibold">
          {toast}
        </div>
      )}

      {/* ERROR */}
      {error && (
        <div className="mb-4 text-red-600 font-semibold">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* FORM */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-8">
          <h1 className="text-2xl font-bold text-black mb-6">
            Add Expense
          </h1>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-black mb-1">
                AMOUNT
              </label>
              <input
                type="number"
                value={amt}
                onChange={(e) => setAmt(e.target.value)}
                className="w-full px-4 py-2 border border-black rounded-lg bg-white text-black"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-black mb-1">
                SOURCE
              </label>
              <input
                value={src}
                onChange={(e) => setSrc(e.target.value)}
                className="w-full px-4 py-2 border border-black rounded-lg bg-white text-black"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-black mb-1">
                CATEGORY
              </label>
              <select
                value={cat}
                onChange={(e) => setCat(e.target.value)}
                className="w-full px-4 py-2 border border-black rounded-lg bg-white text-black"
              >
                {cats.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-black mb-1">
                DATE
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-2 border border-black rounded-lg bg-white text-black"
              />
            </div>
          </div>

          <div className="mt-8 flex items-end justify-between">
            <div className="text-sm text-black">
              <p className="font-bold">Preview</p>
              <p>Source: {src || "-"}</p>
              <p>Category: {cat || "-"}</p>
              <p>Date: {date}</p>
              <p>Amount: ₹{amt || 0}</p>
            </div>

            <button
              onClick={addExpense}
              className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700"
            >
              Submit
            </button>
          </div>
        </div>

        {/* RHS — RECENT EXPENSES (Income-style) */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="text-lg font-bold text-black mb-4">
            Recent Expenses
          </h3>

          {recent.length === 0 ? (
            <p className="text-black">No expenses yet.</p>
          ) : (
            <ul className="space-y-3">
              {recent.map((r) => (
                <li
                  key={r.id}
                  className="flex justify-between items-center border-b pb-2"
                >
                  <div>
                    <p className="font-semibold text-black">{r.desc}</p>
                    <p className="text-sm text-gray-600">{r.date}</p>
                  </div>

                  <span className="font-bold text-red-600">
                    ₹{r.amt}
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
