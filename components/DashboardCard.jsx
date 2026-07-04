"use client";

import {
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

export default function DashboardCard({ title, amount, prevAmount = 0 }) {

  // ---------------- TREND ----------------
  let percent = 0;
  if (prevAmount > 0) {
    percent = Math.round(((amount - prevAmount) / prevAmount) * 100);
  }

  let TrendIcon = null;
  let trendColor = "text-black";

  if (percent > 0) {
    TrendIcon = TrendingUp;
    trendColor = "text-green-600";
  } else if (percent < 0) {
    TrendIcon = TrendingDown;
    trendColor = "text-red-600";
  }

  // ---------------- ICON + COLOR ----------------
  let Icon = Wallet;
  let accent = "bg-blue-100 text-blue-700";

  if (title.toLowerCase().includes("income")) {
    Icon = ArrowUpRight;
    accent = "bg-green-100 text-green-700";
  }

  if (title.toLowerCase().includes("expense")) {
    Icon = ArrowDownRight;
    accent = "bg-red-100 text-red-700";
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold text-black tracking-wide">
          {title}
        </h3>

        <div className={`p-3 rounded-xl ${accent}`}>
          <Icon size={22} />
        </div>
      </div>

      {/* AMOUNT */}
      <p className="text-3xl font-extrabold text-black">
        ₹{amount.toLocaleString()}
      </p>

      {/* TREND */}
      {TrendIcon && (
        <div className={`mt-2 flex items-center gap-1 text-sm font-bold ${trendColor}`}>
          <TrendIcon size={16} />
          {Math.abs(percent)}% from last period
        </div>
      )}
    </div>
  );
}
