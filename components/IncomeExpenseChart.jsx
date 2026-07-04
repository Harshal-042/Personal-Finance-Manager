"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function IncomeExpenseChart({ data }) {
  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-lg font-bold text-black mb-4">
        Income vs Expense Movement
      </h2>

      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={data}>
          <CartesianGrid stroke="#e5e7eb" strokeDasharray="3 3" />

          <XAxis
            dataKey="label"
            stroke="#000"
            tick={{ fill: "#000", fontWeight: 600 }}
          />

          <YAxis
            stroke="#000"
            tick={{ fill: "#000", fontWeight: 600 }}
          />

          <Tooltip
            formatter={(v) => `₹${v.toLocaleString()}`}
            contentStyle={{
              background: "#fff",
              borderRadius: 10,
              border: "1px solid #000",
            }}
          />

          {/* INCOME LINE */}
          <Line
            type="monotone"
            dataKey="income"
            stroke="#16a34a"
            strokeWidth={3}
            dot={false}
            animationDuration={1400}
            animationEasing="ease-in-out"
          />

          {/* EXPENSE LINE */}
          <Line
            type="monotone"
            dataKey="expense"
            stroke="#dc2626"
            strokeWidth={3}
            dot={false}
            animationDuration={1400}
            animationEasing="ease-in-out"
          />
        </LineChart>
      </ResponsiveContainer>

    </div>
  );
}
