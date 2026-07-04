"use client";

import { useEffect, useState } from "react";
import api from "../api/api";
import {
  PieChart, Pie, Cell,
  LineChart, Line,
  XAxis, YAxis,
  Tooltip, Legend,
  CartesianGrid, ResponsiveContainer
} from "recharts";

function getMonthKey(date) {
  return date.slice(0, 7);
}

const BUDGETS = {
  Food: 4000,
  Groceries: 4000,
  Travel: 3000,
  Transport: 2500,
  Bills: 5000,
  Rent: 8000,
  Shopping: 2500,
  Entertainment: 2000,
};

const CATEGORY_COLORS = [
  "#2563eb", "#16a34a", "#dc2626", "#7c3aed",
  "#ea580c", "#0891b2", "#9333ea", "#15803d",
];

export default function ReportsPage() {
  const [tab, setTab] = useState("overview");
  const [period, setPeriod] = useState("all");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // LOAD TRANSACTIONS
  useEffect(() => {
    const loadTransactions = async () => {
      const res = await api.get("/api/transactions");

      if (!Array.isArray(res)) {
        setData([]);
        setLoading(false);
        return;
      }

      setData(res);
      setLoading(false);
    };

    loadTransactions();
  }, []);

  if (loading) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow">
        <p className="text-black font-semibold">Loading reports…</p>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow">
        <h1 className="text-3xl font-bold text-black">Reports</h1>
        <p className="text-black mt-2">
          Add income or expenses to see your financial report.
        </p>
      </div>
    );
  }

  const now = new Date();
  const thisMonth = now.toISOString().slice(0, 7);
  const lastMonth = new Date(
    now.getFullYear(),
    now.getMonth() - 1,
    1
  ).toISOString().slice(0, 7);

  const filtered = data.filter((t) => {
    if (period === "this") return getMonthKey(t.date) === thisMonth;
    if (period === "last") return getMonthKey(t.date) === lastMonth;
    return true;
  });

  let income = 0;
  let expense = 0;
  const cat = {};
  const months = {};

  filtered.forEach((t) => {
    const m = getMonthKey(t.date);
    if (!months[m]) months[m] = { month: m, income: 0, expense: 0 };

    if (t.type === "Income") {
      income += t.amt;
      months[m].income += t.amt;
    } else {
      expense += t.amt;
      months[m].expense += t.amt;
      cat[t.cat] = (cat[t.cat] || 0) + t.amt;
    }
  });

  const savings = income - expense;

  const categories = Object.entries(cat).map(([k, v]) => ({
    name: k,
    value: v,
  }));

  const highest = categories.sort((a, b) => b.value - a.value)[0];

  const riskyBudgets = Object.entries(BUDGETS)
    .map(([k, limit]) => ({
      name: k,
      spent: cat[k] || 0,
      pct: ((cat[k] || 0) / limit) * 100,
    }))
    .filter((b) => b.pct >= 90);

  const monthly = Object.values(months);

  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-black">Reports</h1>

        {/* PERIOD FILTER */}
        <div className="flex gap-3 mt-4 flex-wrap">
          {[
            { k: "all", l: "All Time" },
            { k: "this", l: "This Month" },
            { k: "last", l: "Last Month" },
          ].map((p) => (
            <button
              key={p.k}
              onClick={() => setPeriod(p.k)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition
                ${
                  period === p.k
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-black hover:bg-gray-300"
                }`}
            >
              {p.l}
            </button>
          ))}
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow p-6">
          <p className="text-sm font-semibold text-black">💰 Total Income</p>
          <p className="text-3xl font-bold text-green-600">₹{income}</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6">
          <p className="text-sm font-semibold text-black">💸 Total Expense</p>
          <p className="text-3xl font-bold text-red-600">₹{expense}</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6">
          <p className="text-sm font-semibold text-black">💾 Savings</p>
          <p
            className={`text-3xl font-bold ${
              savings >= 0 ? "text-green-600" : "text-red-600"
            }`}
          >
            ₹{savings}
          </p>
        </div>
      </div>

      {/* INSIGHTS */}
      <div className="bg-white rounded-2xl shadow p-6 space-y-2">
        <h2 className="text-xl font-bold text-black">📌 Insights</h2>

        {highest && (
          <p className="text-black">
            • Highest spending category: <b>{highest.name}</b>
          </p>
        )}

        {savings >= 0 ? (
          <p className="text-green-700 font-medium">
            ✅ You are saving money in this period.
          </p>
        ) : (
          <p className="text-red-600 font-medium">
            ⚠️ Expenses exceed income.
          </p>
        )}

        {riskyBudgets.length > 0 && (
          <p className="text-red-600 font-medium">
            ⚠️ Budget alert: {riskyBudgets.map((b) => b.name).join(", ")}
          </p>
        )}
      </div>

      {/* CHARTS */}
      <div className="bg-white rounded-2xl shadow p-6">

        {/* CHART TABS */}
        <div className="flex gap-3 mb-6 flex-wrap">
          {[
            { k: "overview", l: "📊 Overview" },
            { k: "category", l: "🧾 Category" },
            { k: "monthly", l: "📈 Monthly" },
          ].map((t) => (
            <button
              key={t.k}
              onClick={() => setTab(t.k)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition
                ${
                  tab === t.k
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-200 text-black hover:bg-gray-300"
                }`}
            >
              {t.l}
            </button>
          ))}
        </div>

        {/* CHART TITLE */}
        <h2 className="text-lg font-bold text-black mb-4">
          {tab === "overview" && "Income vs Expense Overview"}
          {tab === "category" && "Expense Breakdown by Category"}
          {tab === "monthly" && "Monthly Income vs Expense Trend"}
        </h2>

        <div className="h-[360px]">
          <ResponsiveContainer width="100%" height="100%">
            {tab === "overview" ? (
              <PieChart>
                <Pie
                  dataKey="value"
                  data={[
                    { name: "Income", value: income },
                    { name: "Expense", value: expense },
                  ]}
                >
                  <Cell fill="#22c55e" />
                  <Cell fill="#ef4444" />
                </Pie>
                <Tooltip formatter={(v) => `₹${v}`} />
                <Legend />
              </PieChart>
            ) : tab === "category" ? (
              <PieChart>
                <Pie dataKey="value" data={categories} innerRadius={70} outerRadius={120}>
                  {categories.map((_, i) => (
                    <Cell
                      key={i}
                      fill={CATEGORY_COLORS[i % CATEGORY_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip formatter={(v, _, p) => `${p.payload.name}: ₹${v}`} />
                <Legend layout="vertical" align="right" />
              </PieChart>
            ) : (
              <LineChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(v) => `₹${v}`} />
                <Legend />
                <Line dataKey="income" stroke="#22c55e" strokeWidth={2} />
                <Line dataKey="expense" stroke="#ef4444" strokeWidth={2} />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
