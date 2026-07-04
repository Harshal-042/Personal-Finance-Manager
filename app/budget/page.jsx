"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "../api/api";

export default function BudgetPage() {
  const router = useRouter();

  const now = new Date();
  const monthKey = `${now.getFullYear()}-${String(
    now.getMonth() + 1
  ).padStart(2, "0")}`;

  const [loading, setLoading] = useState(true);
  const [budgets, setBudgets] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    category_id: "",
    amount: "",
  });

  /* ---------- AUTH ---------- */
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.replace("/login");
      return;
    }
    setLoading(false);
  }, [router]);

  /* ---------- LOAD DATA ---------- */
  useEffect(() => {
    if (loading) return;

    const loadAll = async () => {
      const [bRes, tRes, cRes] = await Promise.all([
        api.get(`/api/budgets?month=${monthKey}`),
        api.get("/api/transactions"),
        api.get("/api/categories?type=Expense"),
      ]);

      setBudgets(Array.isArray(bRes) ? bRes : []);
      setExpenses(
        Array.isArray(tRes) ? tRes.filter((t) => t.type === "Expense") : []
      );
      setCategories(Array.isArray(cRes) ? cRes : []);
    };

    loadAll();
  }, [loading, monthKey]);

  /* ---------- SPENT MAP ---------- */
  const spentByCategory = expenses.reduce((acc, t) => {
    acc[t.cat] = (acc[t.cat] || 0) + Number(t.amt);
    return acc;
  }, {});

  /* ---------- SAVE ---------- */
  const saveBudget = async (e) => {
    e.preventDefault();
    setSaving(true);

    const res = await api.post("/api/budgets", {
      category_id: Number(form.category_id),
      amount: Number(form.amount),
      month: monthKey,
    });

    setSaving(false);

    if (res?.__error) {
      alert(res.data?.error || "Failed to save budget");
      return;
    }

    // refresh
    const refreshed = await api.get(`/api/budgets?month=${monthKey}`);
    setBudgets(Array.isArray(refreshed) ? refreshed : []);

    setForm({ category_id: "", amount: "" });
    setShowModal(false);
  };

  if (loading) return null;

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-black">Budget Planner</h1>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          + New Budget
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-sm text-black">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Category</th>
              <th className="p-3 text-right">Budget</th>
              <th className="p-3 text-right">Spent</th>
              <th className="p-3 text-right">Remaining</th>
            </tr>
          </thead>

          <tbody>
            {budgets.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-6 text-center">
                  No budgets added yet.
                </td>
              </tr>
            ) : (
              budgets.map((b) => {
                const spent = spentByCategory[b.category_name] || 0;
                const remaining = b.amount - spent;

                return (
                  <tr key={b.id} className="border-t">
                    <td className="p-3">{b.category_name}</td>
                    <td className="p-3 text-right">₹{b.amount}</td>
                    <td className="p-3 text-right">₹{spent}</td>
                    <td
                      className={`p-3 text-right font-semibold ${
                        remaining < 0 ? "text-red-600" : "text-green-600"
                      }`}
                    >
                      ₹{remaining}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md relative">

            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-black text-xl font-bold"
            >
              ×
            </button>

            <h2 className="text-lg font-bold text-black mb-4">
              Add New Budget
            </h2>

            <form onSubmit={saveBudget} className="space-y-4">

              <select
                required
                value={form.category_id}
                onChange={(e) =>
                  setForm({ ...form, category_id: e.target.value })
                }
                className="w-full border px-3 py-2 rounded text-black"
              >
                <option value="">Select Category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>

              <input
                type="number"
                required
                placeholder="Budget Amount"
                value={form.amount}
                onChange={(e) =>
                  setForm({ ...form, amount: e.target.value })
                }
                className="w-full border px-3 py-2 rounded text-black"
              />

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2 rounded-lg border hover:bg-gray-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className={`flex-1 py-2 rounded-lg text-white ${
                    saving
                      ? "bg-blue-400 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700"
                  }`}
                >
                  {saving ? "Saving…" : "Save Budget"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
}
