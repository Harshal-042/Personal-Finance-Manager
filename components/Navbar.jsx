"use client";

import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const path = usePathname();
  const router = useRouter();

  // Map routes to page titles
  const titles = {
    "/": "Dashboard",
    "/income": "Add Income",
    "/expense": "Add Expense",
    "/budget": "Budget",
    "/reports": "Reports",
    "/login": "Login",
    "/signup": "Create Account",
    "/blog": "Finance Blog",
    "/settings": "Settings",
  };

  const title = titles[path] || "Finance App";

  // Logout function
  const logout = () => {
    localStorage.removeItem("user");
    router.push("/login");
  };

  const hideRightSide = path === "/login" || path === "/signup";

  // ❗ Search disabled everywhere for now
  const showSearch = false;

  return (
    <header className="bg-white border border-gray-200 rounded-2xl px-6 py-4
                       flex items-center justify-between shadow-sm">

      {/* LEFT: Page Title */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          {title}
        </h1>
        <p className="text-sm text-gray-600">
          Personal Finance Manager
        </p>
      </div>

      {/* RIGHT SIDE */}
      {!hideRightSide && (
        <div className="flex items-center gap-5">

          {/* SEARCH - Disabled */}
          {showSearch && (
            <div className="relative">
              <input
                type="text"
                placeholder="Search transactions"
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg
                           text-sm focus:ring-2 focus:ring-blue-500
                           focus:outline-none"
              />
              <span className="absolute left-3 top-2.5 text-gray-400">
                🔍
              </span>
            </div>
          )}

          {/* Logout */}
          <button
            onClick={logout}
            className="px-4 py-2 rounded-lg border border-red-300
                       text-red-700 font-semibold text-sm
                       hover:bg-red-50 transition"
          >
            Logout
          </button>

          {/* Avatar */}
          <div className="w-10 h-10 rounded-full bg-blue-100
                          flex items-center justify-center
                          text-blue-700 font-bold">
            U
          </div>
        </div>
      )}
    </header>
  );
}
