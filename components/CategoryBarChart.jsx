"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function CategoryBarChart({ data }) {
  return (
    <div className="bg-white rounded-xl shadow p-6 max-w-4xl mx-auto">

      <h2 className="text-lg font-bold text-gray-900 mb-1 tracking-tight">
        Category-wise Expenses
      </h2>
      <p className="text-sm text-gray-500 mb-4">
        Total spending across different categories
      </p>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="value" fill="#4f46e5" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}
