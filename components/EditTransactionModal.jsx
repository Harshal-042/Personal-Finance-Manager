"use client";

import { useState, useEffect } from "react";

export default function EditTransactionModal({ show, tx, onClose, onSave }) {
  if (!show) return null;

  // Local state so edits don't update instantly
  const [form, setForm] = useState({
    date: "",
    desc: "",
    cat: "",
    amt: "",
    type: "Income",
  });

  // Load selected transaction into local state
  useEffect(() => {
    if (tx) {
      setForm({
        date: tx.date || "",
        desc: tx.desc || "",
        cat: tx.cat || "",
        amt: tx.amt || "",
        type: tx.type || "Income",
      });
    }
  }, [tx]);

  // Handle final save button click
  const handleSave = () => {
    onSave({
      ...tx,
      date: form.date,
      desc: form.desc,
      cat: form.cat,
      amt: Number(form.amt),
      type: form.type,
    });

    onClose(); // close modal
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-xl w-96">

        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Edit Transaction
        </h2>

        {/* Date */}
        <input
          type="date"
          value={form.date}
          className="
            w-full p-2 border border-gray-300 rounded mb-3
            bg-white text-gray-900
            focus:outline-none focus:ring-2 focus:ring-blue-500
          "
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        {/* Description */}
        <input
          type="text"
          value={form.desc}
          placeholder="Description"
          className="
            w-full p-2 border border-gray-300 rounded mb-3
            bg-white text-gray-900
            placeholder:text-gray-400
            focus:outline-none focus:ring-2 focus:ring-blue-500
          "
          onChange={(e) => setForm({ ...form, desc: e.target.value })}
        />

        {/* Category */}
        <input
          type="text"
          value={form.cat}
          placeholder="Category"
          className="
            w-full p-2 border border-gray-300 rounded mb-3
            bg-white text-gray-900
            placeholder:text-gray-400
            focus:outline-none focus:ring-2 focus:ring-blue-500
          "
          onChange={(e) => setForm({ ...form, cat: e.target.value })}
        />

        {/* Amount */}
        <input
          type="number"
          value={form.amt}
          placeholder="Amount"
          className="
            w-full p-2 border border-gray-300 rounded mb-3
            bg-white text-gray-900
            placeholder:text-gray-400
            focus:outline-none focus:ring-2 focus:ring-blue-500
          "
          onChange={(e) => setForm({ ...form, amt: e.target.value })}
        />

        {/* Type */}
        <select
          value={form.type}
          className="
            w-full p-2 border border-gray-300 rounded mb-4
            bg-white text-gray-900
            focus:outline-none focus:ring-2 focus:ring-blue-500
          "
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        >
          <option value="Income">Income</option>
          <option value="Expense">Expense</option>
        </select>

        {/* Buttons */}
        <div className="flex justify-end gap-2">

          {/* Cancel */}
          <button
            onClick={onClose}
            className="
              px-4 py-2 rounded
              bg-gray-200 text-gray-800
              hover:bg-gray-300 transition
            "
          >
            Cancel
          </button>

          {/* Save Changes */}
          <button
            onClick={handleSave}
            className="
              px-4 py-2 rounded
              bg-blue-600 text-white
              hover:bg-blue-700 transition
            "
          >
            Save Changes
          </button>

        </div>
      </div>
    </div>
  );
}
