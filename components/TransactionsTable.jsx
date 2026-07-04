"use client";

import { useEffect, useMemo, useState } from "react";

export default function TransactionsTable({
  data,
  onDelete,
  onEdit,
}) {
  const [displayData, setDisplayData] = useState(data || []);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  // ---------------- FILTERS (UNCHANGED) ----------------
  const [typeFilter, setTypeFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const categories = useMemo(() => {
    const s = new Set();
    data.forEach((t) => t.cat && s.add(t.cat));
    return Array.from(s).sort();
  }, [data]);

  useEffect(() => {
    const filtered = data.filter((t) => {
      if (typeFilter !== "All" && t.type !== typeFilter) return false;
      if (categoryFilter !== "All" && t.cat !== categoryFilter) return false;
      return true;
    });
    setDisplayData(filtered);
  }, [data, typeFilter, categoryFilter]);

  // ---------------- INLINE EDIT HANDLERS ----------------
  const startEdit = (tx) => {
    setEditingId(tx.id);
    setEditForm({ ...tx });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const saveEdit = () => {
    onEdit(editForm);
    setEditingId(null);
  };

  if (!data || data.length === 0) {
    return (
      <div className="bg-white mt-10 p-6 rounded-2xl shadow text-black">
        No transactions added yet.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow mt-10 overflow-x-auto">
      {/* FILTER BAR */}
      <div className="px-6 pt-6 pb-4 flex gap-4 items-center">
        <h3 className="text-lg font-bold text-black">Recent Transactions</h3>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-3 py-2 border border-black rounded text-black bg-white"
        >
          <option value="All">All Types</option>
          <option value="Income">Income</option>
          <option value="Expense">Expense</option>
        </select>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3 py-2 border border-black rounded text-black bg-white"
        >
          <option value="All">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* TABLE */}
      <table className="min-w-full text-sm">
        <thead className="bg-slate-100">
          <tr>
            <th className="p-3 text-left font-bold text-black">Date</th>
            <th className="p-3 text-left font-bold text-black">Description</th>
            <th className="p-3 text-left font-bold text-black">Category</th>
            <th className="p-3 text-right font-bold text-black">Amount</th>
            <th className="p-3 text-left font-bold text-black">Type</th>
            <th className="p-3 text-center font-bold text-black">Actions</th>
          </tr>
        </thead>

        <tbody>
          {displayData.map((t) => {
            const isEditing = editingId === t.id;

            return (
              <tr key={t.id} className="border-t">
                {/* DATE */}
                <td className="p-3 text-black">
                  {isEditing ? (
                    <input
                      type="date"
                      value={editForm.date}
                      onChange={(e) =>
                        setEditForm({ ...editForm, date: e.target.value })
                      }
                      className="border px-2 py-1 rounded text-black"
                    />
                  ) : (
                    t.date
                  )}
                </td>

                {/* DESC */}
                <td className="p-3 text-black">
                  {isEditing ? (
                    <input
                      value={editForm.desc}
                      onChange={(e) =>
                        setEditForm({ ...editForm, desc: e.target.value })
                      }
                      className="border px-2 py-1 rounded text-black"
                    />
                  ) : (
                    t.desc
                  )}
                </td>

                {/* CATEGORY */}
                <td className="p-3 text-black">
                  {isEditing ? (
                    <input
                      value={editForm.cat}
                      onChange={(e) =>
                        setEditForm({ ...editForm, cat: e.target.value })
                      }
                      className="border px-2 py-1 rounded text-black"
                    />
                  ) : (
                    t.cat
                  )}
                </td>

                {/* AMOUNT */}
                <td className="p-3 text-right text-black">
                  {isEditing ? (
                    <input
                      type="number"
                      value={editForm.amt}
                      onChange={(e) =>
                        setEditForm({ ...editForm, amt: Number(e.target.value) })
                      }
                      className="border px-2 py-1 rounded text-black w-24"
                    />
                  ) : (
                    `₹${Number(t.amt).toLocaleString()}`
                  )}
                </td>

                {/* TYPE */}
                <td className="p-3 text-black">
                  {isEditing ? (
                    <select
                      value={editForm.type}
                      onChange={(e) =>
                        setEditForm({ ...editForm, type: e.target.value })
                      }
                      className="border px-2 py-1 rounded text-black bg-white"
                    >
                      <option value="Income">Income</option>
                      <option value="Expense">Expense</option>
                    </select>
                  ) : (
                    <span
                      className={
                        t.type === "Income"
                          ? "text-green-600 font-semibold"
                          : "text-red-600 font-semibold"
                      }
                    >
                      {t.type}
                    </span>
                  )}
                </td>

                {/* ACTIONS */}
                <td className="p-3 text-center space-x-3">
                  {isEditing ? (
                    <>
                      <button
                        onClick={saveEdit}
                        className="text-green-600 font-semibold hover:underline"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="text-black font-semibold hover:underline"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => startEdit(t)}
                        className="text-blue-600 font-semibold hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => onDelete(t.id)}
                        className="text-red-600 font-semibold hover:underline"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
