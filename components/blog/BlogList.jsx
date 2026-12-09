"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const formatDate = (iso) => {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00");
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const BlogList = ({ posts = [] }) => {
  const [tag, setTag] = useState("All");
  const tags = useMemo(
    () => ["All", ...Array.from(new Set(posts.flatMap((p) => p.tags || [])))],
    [posts]
  );
  const filtered =
    tag === "All" ? posts : posts.filter((p) => (p.tags || []).includes(tag));

  return (
    <main className="px-5 pb-24 pt-32 md:px-10 md:pt-40">
    <div className="mx-auto w-full max-w-[680px]">
      <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
        Blog
      </h1>
      <p className="mt-3 leading-relaxed text-white-50">
        Notes on shipping AI, hardware, and frontend work.
      </p>

      <div
        role="tablist"
        aria-label="Filter posts by tag"
        className="mt-8 flex flex-wrap gap-2"
      >
        {tags.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={t === tag}
            onClick={() => setTag(t)}
            className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-white ${
              t === tag
                ? "bg-white text-black"
                : "border border-black-50 bg-black-100 text-white-50 hover:text-white"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-8 border-t border-white/10">
        {filtered.map((p) => (
          <Link
            key={p.slug}
            href={`/blog/${p.slug}`}
            className="group flex gap-4 border-b border-white/10 py-6 focus-visible:outline-2 focus-visible:outline-white sm:gap-6"
          >
            {p.cover && (
              <img
                src={p.cover}
                alt={p.title}
                loading="lazy"
                className="h-20 w-20 shrink-0 rounded-xl border border-white/10 object-cover transition-transform duration-300 group-hover:scale-[1.03] sm:h-28 sm:w-28"
              />
            )}
            <span className="min-w-0">
              <span className="font-mono text-xs text-white/40">
                {formatDate(p.date)} · {p.readMinutes} min
              </span>
              <span className="mt-2 block text-xl font-bold leading-snug text-white group-hover:underline md:text-2xl">
                {p.title}
              </span>
              <span className="mt-2 hidden text-sm leading-relaxed text-white-50 sm:block md:text-base">
                {p.excerpt}
              </span>
              <span className="mt-2 block font-mono text-xs text-white/40">
                {(p.tags || []).join(" · ")}
              </span>
            </span>
          </Link>
        ))}
        {filtered.length === 0 && (
          <p className="py-10 text-center text-white-50">No posts yet.</p>
        )}
      </div>
    </div>
    </main>
  );
};

export default BlogList;
