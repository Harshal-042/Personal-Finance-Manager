"use client";

import { useState } from "react";
import Link from "next/link";
import blogData from "./blogData";

export default function BlogPage() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filters = ["All", "Beginner", "Student", "Practical", "Seasonal"];

  const featuredBlogs = blogData.filter((b) => b.featured);

  // Apply filter + search together
  const filteredBlogs = blogData.filter((post) => {
    const matchesFilter =
      filter === "All" || post.audience === filter;

    const searchText = search.toLowerCase();

    const matchesSearch =
      post.title.toLowerCase().includes(searchText) ||
      post.desc.toLowerCase().includes(searchText) ||
      post.content.toLowerCase().includes(searchText);

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-10">

      {/* PAGE HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Finance Blog
        </h1>
        <p className="text-gray-900">
          Simple, practical finance guides designed for beginners and students.
        </p>
      </div>

      {/* SEARCH BAR */}
      <div className="max-w-md">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search articles..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg
                     text-gray-900 focus:outline-none
                     focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* FEATURED ARTICLES */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          ⭐ Featured Articles
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredBlogs.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.id}`}
              className="bg-blue-50 border border-blue-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition block"
            >
              <span className="text-xs font-semibold text-blue-800">
                {post.category}
              </span>

              <h3 className="text-lg font-bold text-gray-900 mt-2">
                {post.title}
              </h3>

              <p className="text-sm text-gray-900 mt-2">
                {post.desc}
              </p>

              <p className="text-xs text-gray-800 mt-3">
                ⏱ {post.readTime}
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* FILTER BUTTONS */}
      <div className="flex flex-wrap gap-3">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition
              ${
                filter === f
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-900 hover:bg-gray-300"
              }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* BLOG RESULTS */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Results
        </h2>

        {filteredBlogs.length === 0 ? (
          <p className="text-gray-900">
            No articles found.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBlogs.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.id}`}
                className="bg-white rounded-2xl shadow p-6 hover:shadow-lg transition block"
              >
                <div className="flex justify-between text-xs text-gray-900 mb-2">
                  <span>{post.category}</span>
                  <span>⏱ {post.readTime}</span>
                </div>

                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                  {post.title}
                </h2>

                <p className="text-sm text-gray-900">
                  {post.desc}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
