"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import api from "./api/api";

import DashboardCard from "../components/DashboardCard";
import IncomeExpenseChart from "../components/IncomeExpenseChart";
import MonthlyTrend from "../components/MonthlyTrend";
import ExpensePieChart from "../components/ExpensePieChart";
import CategoryBarChart from "../components/CategoryBarChart";
import TransactionsTable from "../components/TransactionsTable";
// import EditTransactionModal from "../components/EditTransactionModal";

export default function Home() {
  const router = useRouter();
  const pathname = usePathname();

  const [tx, setTx] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadedOnce, setLoadedOnce] = useState(false);
  const [selectedChart, setSelectedChart] = useState("incomeExpense");

  // 🔹 MODAL STATE
  const [showEdit, setShowEdit] = useState(false);
  const [selectedTx, setSelectedTx] = useState(null);

  // ---------------- LOAD TRANSACTIONS ----------------
  const loadTransactions = useCallback(async () => {
    if (loadedOnce) return;

    const token = localStorage.getItem("token");
    if (!token) {
      router.replace("/login");
      return;
    }

    setLoading(true);
    const res = await api.get("/api/transactions");

    if (res?.__unauthorized) {
      router.replace("/login");
      return;
    }

    setTx(Array.isArray(res) ? res : []);
    setLoading(false);
    setLoadedOnce(true);
  }, [router, loadedOnce]);

  useEffect(() => {
    if (pathname !== "/") return;
    loadTransactions();
  }, [pathname, loadTransactions]);

  // ---------------- DELETE ----------------
  const handleDelete = async (id) => {
    if (!confirm("Delete this transaction?")) return;

    const res = await api.delete(`/api/transactions/${id}`);
    if (res?.__error) {
      alert("Delete failed");
      return;
    }

    setTx((prev) => prev.filter((t) => t.id !== id));
  };

  // ---------------- EDIT ----------------
  const handleEdit = (transaction) => {
    setSelectedTx(transaction);
    setShowEdit(true);
  };

  const handleSaveEdit = async (updatedTx) => {
    const res = await api.put(`/api/transactions/${updatedTx.id}`, updatedTx);

    if (res?.__error) {
      alert("Update failed");
      return;
    }

    setTx((prev) =>
      prev.map((t) => (t.id === updatedTx.id ? updatedTx : t))
    );
  };

  if (loading) return null;

  // ---------------- CALCULATIONS ----------------
  const incomeTotal = tx
    .filter((t) => t.type === "Income")
    .reduce((s, t) => s + Number(t.amt || 0), 0);

  const expenseTotal = tx
    .filter((t) => t.type === "Expense")
    .reduce((s, t) => s + Number(t.amt || 0), 0);

  let runIncome = 0;
  let runExpense = 0;

  const incomeExpenseData = tx.map((t, i) => {
    if (t.type === "Income") runIncome += t.amt;
    if (t.type === "Expense") runExpense += t.amt;

    return {
      label: `Tx ${i + 1}`,
      income: runIncome,
      expense: runExpense,
    };
  });

  const monthlyTrendData = Object.values(
    tx.reduce((acc, t) => {
      const m = t.date.slice(0, 7);
      acc[m] = acc[m] || { month: m, income: 0, expense: 0 };
      if (t.type === "Income") acc[m].income += t.amt;
      if (t.type === "Expense") acc[m].expense += t.amt;
      return acc;
    }, {})
  );

  const expensePieData = Object.values(
    tx
      .filter((t) => t.type === "Expense")
      .reduce((acc, t) => {
        acc[t.cat] = acc[t.cat] || { name: t.cat, value: 0 };
        acc[t.cat].value += t.amt;
        return acc;
      }, {})
  );

  const categoryBarData = Object.values(
    tx
      .filter((t) => t.type === "Expense")
      .reduce((acc, t) => {
        acc[t.cat] = acc[t.cat] || { category: t.cat, value: 0 };
        acc[t.cat].value += t.amt;
        return acc;
      }, {})
  );

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <DashboardCard title="Total Income" amount={incomeTotal} icon="💰" />
        <DashboardCard title="Total Expense" amount={expenseTotal} icon="💸" />
        <DashboardCard title="Balance" amount={incomeTotal - expenseTotal} icon="📊" />
      </div>

      <div className="bg-white rounded-2xl shadow p-6 mb-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-black">Analytics Overview</h2>

          <select
            value={selectedChart}
            onChange={(e) => setSelectedChart(e.target.value)}
            className="border border-black rounded-md px-3 py-1 bg-white text-black"
          >
            <option value="incomeExpense">Income vs Expense</option>
            <option value="monthly">Monthly Trend</option>
            <option value="category">Category Wise Expenses</option>
            <option value="pie">Expense Breakdown</option>
          </select>
        </div>

        {selectedChart === "incomeExpense" && (
          <IncomeExpenseChart data={incomeExpenseData} />
        )}
        {selectedChart === "monthly" && (
          <MonthlyTrend data={monthlyTrendData} />
        )}
        {selectedChart === "category" && (
          <CategoryBarChart data={categoryBarData} />
        )}
        {selectedChart === "pie" && (
          <ExpensePieChart data={expensePieData} />
        )}
      </div>

      <TransactionsTable
        data={tx}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* ✅ EDIT MODAL
      <EditTransactionModal
        show={showEdit}
        tx={selectedTx}
        onClose={() => setShowEdit(false)}
        onSave={handleSaveEdit}
      /> */}
    </>
  );
}
