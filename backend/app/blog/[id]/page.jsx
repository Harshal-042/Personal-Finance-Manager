"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import blogData from "../blogData";

export default function BlogDetailPage() {
  const { id } = useParams();

  const blog = blogData.find(
    (b) => b.id === Number(id)
  );

  if (!blog) {
    return (
      <div className="bg-white p-8 rounded-xl shadow">
        <h2 className="text-xl font-bold text-gray-900">
          Blog not found
        </h2>
        <p className="text-gray-900 mt-2">
          The article you are looking for does not exist.
        </p>

        <Link
          href="/blog"
          className="inline-block mt-4 text-blue-600 font-semibold"
        >
          ← Back to Blog
        </Link>
      </div>
    );
  }

  // ✅ Related articles logic
  const relatedBlogs = blogData.filter(
    (b) =>
      b.id !== blog.id &&
      (b.category === blog.category ||
        b.audience === blog.audience)
  ).slice(0, 3);

  return (
    <div className="max-w-3xl mx-auto space-y-10">

      {/* BACK LINK */}
      <Link
        href="/blog"
        className="text-blue-600 font-medium"
      >
        ← Back to Blog
      </Link>

      {/* BLOG HEADER */}
      <div className="bg-white rounded-2xl shadow p-8">
        <span className="text-sm font-semibold text-blue-700">
          {blog.category}
        </span>

        <h1 className="text-3xl font-bold text-gray-900 mt-2">
          {blog.title}
        </h1>

        <p className="text-sm text-gray-900 mt-2">
          ⏱ {blog.readTime} · {blog.audience}
        </p>
      </div>

      {/* BLOG CONTENT */}
      <div className="bg-white rounded-2xl shadow p-8">
        <p className="text-gray-900 leading-relaxed text-lg">
          {blog.content}
        </p>
      </div>

      {/* ✅ RELATED ARTICLES */}
      {relatedBlogs.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Recommended for you
          </h2>

          <div className="grid sm:grid-cols-2 gap-6">
            {relatedBlogs.map((rel) => (
              <Link
                key={rel.id}
                href={`/blog/${rel.id}`}
                className="bg-white rounded-xl shadow p-5 hover:shadow-lg transition block"
              >
                <span className="text-xs font-semibold text-blue-700">
                  {rel.category}
                </span>

                <h3 className="text-lg font-bold text-gray-900 mt-2">
                  {rel.title}
                </h3>

                <p className="text-sm text-gray-900 mt-1">
                  {rel.desc}
                </p>

                <p className="text-xs text-gray-800 mt-3">
                  ⏱ {rel.readTime}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
