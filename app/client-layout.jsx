"use client";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ClientLayout({ children }) {
  const path = usePathname();
  const router = useRouter();

  const [checkedAuth, setCheckedAuth] = useState(false);

  const publicPages = ["/login", "/signup", "/blog"];

  useEffect(() => {
    const token = localStorage.getItem("token");

    // ⛔ Not logged in
    if (!token && !publicPages.includes(path)) {
      router.replace("/login");
      return;
    }

    // ⛔ Logged in but visiting auth pages
    if (token && (path === "/login" || path === "/signup")) {
      router.replace("/");
      return;
    }

    // ✅ Auth check completed
    setCheckedAuth(true);
  }, [path, router]);

  // ⛔ Prevent UI flicker
  if (!checkedAuth) return null;

  const hideSidebar = path === "/login" || path === "/signup";

  return (
    <div className="flex min-h-screen bg-gray-100">
      {!hideSidebar && <Sidebar />}

      <div className={`flex-1 ${hideSidebar ? "ml-0" : "ml-64"}`}>
        {!hideSidebar && (
          <div className="p-6">
            <Navbar />
          </div>
        )}

        <main className="p-8">
          <div className="max-w-6xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
