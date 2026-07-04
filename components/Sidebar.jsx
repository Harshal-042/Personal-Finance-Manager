"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Sidebar() {
  const path = usePathname();
  const router = useRouter();
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setLoggedIn(!!token);
  }, [path]);

  const linkClass = (href) =>
    `flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-semibold transition-all
     ${
       path === href
         ? "bg-blue-600 text-white shadow"
         : "text-gray-200 hover:bg-gray-800 hover:text-white"
     }`;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setLoggedIn(false);
    router.replace("/login");
  };

  return (
    <aside className="w-64 min-h-screen bg-gray-900 text-white
                      px-5 py-6 fixed left-0 top-0 shadow-2xl z-40">

      <div className="mb-10">
        <h1 className="text-2xl font-bold tracking-wide">💸 Finance App</h1>
        <p className="text-sm text-gray-400 mt-1">Personal Dashboard</p>
      </div>

      <nav>
        <ul className="space-y-2">

          {loggedIn && (
            <>
              {/* 🔑 PREFETCH DISABLED (CRITICAL FIX) */}
              <li>
                <Link
                  href="/"
                  prefetch={false}
                  className={linkClass("/")}
                >
                  📊 Dashboard
                </Link>
              </li>

              <li>
                <Link href="/income" className={linkClass("/income")}>
                  💰 Add Income
                </Link>
              </li>

              <li>
                <Link href="/expense" className={linkClass("/expense")}>
                  🧾 Add Expense
                </Link>
              </li>

              <li>
                <Link href="/budget" className={linkClass("/budget")}>
                  🎯 Budget
                </Link>
              </li>

              <li>
                <Link href="/reports" className={linkClass("/reports")}>
                  📈 Reports
                </Link>
              </li>

              <li>
                <Link href="/blog" className={linkClass("/blog")}>
                  📰 Finance Blog
                </Link>
              </li>

              <li>
                <Link href="/settings" className={linkClass("/settings")}>
                  ⚙ Settings
                </Link>
              </li>
            </>
          )}

          {!loggedIn && (
            <>
              <li className="pt-3 border-t border-gray-800">
                <Link href="/login" className={linkClass("/login")}>
                  🔐 Login
                </Link>
              </li>
              <li>
                <Link href="/signup" className={linkClass("/signup")}>
                  📝 Signup
                </Link>
              </li>
            </>
          )}

          {loggedIn && (
            <li className="pt-4">
              <button
                onClick={handleLogout}
                className="w-full py-2 rounded-lg bg-red-600 hover:bg-red-700 text-sm font-semibold"
              >
                🚪 Logout
              </button>
            </li>
          )}
        </ul>
      </nav>

      <div className="absolute bottom-6 left-5 right-5 text-xs text-gray-500">
        © 2025 • Student Project
      </div>
    </aside>
  );
}
