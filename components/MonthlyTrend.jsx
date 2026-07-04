"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export default function MonthlyTrend({ data }) {
  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-lg font-bold text-black mb-4">
        Monthly Income vs Expense
      </h2>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data}>
          <CartesianGrid stroke="#e5e7eb" />

          <XAxis
            dataKey="month"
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

          <Legend />

          {/* INCOME BAR */}
          <Bar
            dataKey="income"
            fill="#16a34a"
            radius={[6, 6, 0, 0]}
            animationDuration={900}
          />

          {/* EXPENSE BAR */}
          <Bar
            dataKey="expense"
            fill="#dc2626"
            radius={[6, 6, 0, 0]}
            animationDuration={900}
          />
        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}
