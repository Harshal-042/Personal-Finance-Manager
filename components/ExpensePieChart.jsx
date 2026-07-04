"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = [
  "#dc2626",
  "#16a34a",
  "#2563eb",
  "#7c3aed",
  "#ea580c",
];

export default function ExpensePieChart({ data = [] }) {
  if (!Array.isArray(data) || data.length === 0) {
    return <p className="text-black">No expense data</p>;
  }

  return (
    <div className="bg-white rounded-xl p-6">
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={90}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>

          <Tooltip
            formatter={(v) => `₹${Number(v).toLocaleString()}`}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* LEGEND */}
      <div className="grid grid-cols-2 gap-2 mt-4">
        {data.map((d, i) => (
          <div key={i} className="flex items-center gap-2 text-sm text-black">
            <span
              className="w-3 h-3 rounded-sm"
              style={{ backgroundColor: COLORS[i % COLORS.length] }}
            />
            {d.name}
          </div>
        ))}
      </div>
    </div>
  );
}
