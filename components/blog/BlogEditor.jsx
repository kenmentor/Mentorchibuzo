"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import RichEditor from "../RichEditor";
import { COVERS } from "../../lib/media";

const inputCls =
  "w-full rounded-xl border border-white/10 bg-black-100 px-4 py-3 text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none";

const BlogEditor = ({ slug }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(!!slug);
  const [title, setTitle] = useState("");
  const [slugField, setSlugField] = useState("");
  const [touchedSlug, setTouchedSlug] = useState(!!slug);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [tags, setTags] = useState("");
  const [readMinutes, setReadMinutes] = useState(5);
  const [cover, setCover] = useState(COVERS[0]);
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [published, setPublished] = useState(true);
  const [coverUploading, setCoverUploading] = useState(false);
  const [coverError, setCoverError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!slug) return;
    fetch(`/api/posts/${slug}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        const p = d?.post;
        if (!p) return;
        setTitle(p.title || "");
        setSlugField(p.slug);
        setTouchedSlug(true);
        setDate(p.date || "");
        setTags((p.tags || []).join(", "));
        setReadMinutes(p.readMinutes ?? 5);
        setCover(p.cover || COVERS[0]);
        setExcerpt(p.excerpt || "");
        setContent(p.content || "");
        setPublished(p.published !== false);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  const finalSlug = useMemo(() => {
    if (slug) return slug;
    if (touchedSlug && slugField) return slugField;
    return title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/[\s_]+/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 80);
  }, [slug, touchedSlug, slugField, title]);

  const handleSave = async () => {
    if (!title.trim()) return;
    setSaving(true);
    const body = {
      slug: finalSlug,
      title: title.trim(),
      excerpt: excerpt.trim(),
      date,
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
      readMinutes: Number(readMinutes) || 5,
      cover,
      content,
      published,
    };
    const res = await fetch(slug ? `/api/posts/${slug}` : "/api/posts", {
      method: slug ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    setSaving(false);
    if (res.ok) {
      router.push(`/blog/${finalSlug}`);
      router.refresh();
    }
  };

  const handleDelete = async () => {
    if (!slug) return;
    if (!window.confirm(`Delete "${title}" permanently?`)) return;
    await fetch(`/api/posts/${slug}`, { method: "DELETE" });
    router.push("/admin?tab=posts");
    router.refresh();
  };

  const handleCoverFile = async (file) => {
    if (!file) return;
    setCoverError("");
    setCoverUploading(true);
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: form });
      if (!res.ok) throw new Error("upload failed");
      const data = await res.json();
      setCover(data.url);
    } catch {
      setCoverError("Upload failed — is Cloudinary configured on the server?");
    } finally {
      setCoverUploading(false);
    }
  };

  if (loading) {
    return (
      <main className="px-5 pb-24 pt-32 md:px-10 md:pt-40">
        <div className="mx-auto w-full max-w-[860px]">
          <div className="h-10 w-1/2 animate-pulse rounded-lg bg-white/10" />
          <div className="mt-4 h-96 animate-pulse rounded-xl bg-white/5" />
        </div>
      </main>
    );
  }

  return (
    <main className="px-5 pb-24 pt-32 md:px-10 md:pt-40">
      <div className="mx-auto w-full max-w-[860px]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-bold text-white md:text-4xl">
            {slug ? "Edit post" : "New post"}
          </h1>
          <div className="flex items-center gap-2">
            <label className="flex cursor-pointer items-center gap-2 font-mono text-xs text-white/60">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className="size-4 accent-white"
              />
              Published
            </label>
            {slug && (
              <button
                onClick={handleDelete}
                className="cursor-pointer rounded-full border border-red-500/40 px-4 py-2 text-sm font-semibold text-red-300 hover:text-red-200"
              >
                Delete
              </button>
            )}
            <button
              onClick={handleSave}
              disabled={!title.trim() || saving}
              className="cursor-pointer rounded-full bg-white px-5 py-2 text-sm font-bold text-black disabled:opacity-40"
            >
              {saving ? "Saving…" : "Save"}
            </button>
          </div>
        </div>
        <p className="mt-2 font-mono text-xs text-white/40">
          /blog/{finalSlug || "…"} · saved to MongoDB, live instantly
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Post title"
            className={`${inputCls} text-lg font-bold sm:col-span-2`}
          />
          <input
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Excerpt — one or two lines"
            className={`${inputCls} sm:col-span-2`}
          />
          <input
            value={touchedSlug || slug ? finalSlug : finalSlug}
            onChange={(e) => {
              setTouchedSlug(true);
              setSlugField(
                e.target.value
                  .toLowerCase()
                  .replace(/[^a-z0-9\s-]/g, "")
                  .replace(/[\s_]+/g, "-")
              );
            }}
            placeholder="slug"
            readOnly={!!slug}
            className={`${inputCls} font-mono text-sm ${
              slug ? "opacity-60" : ""
            }`}
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={`${inputCls} font-mono text-sm`}
          />
          <input
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="tags, comma, separated"
            className={`${inputCls} text-sm`}
          />
          <div className="grid grid-cols-2 gap-4">
            <input
              type="number"
              min={1}
              value={readMinutes}
              onChange={(e) => setReadMinutes(e.target.value)}
              className={`${inputCls} text-sm`}
              aria-label="Read minutes"
            />
            <label
              className="cursor-pointer rounded-xl border border-dashed border-white/20 px-4 py-2.5 text-center text-sm font-semibold text-white/70 hover:border-white/50 hover:text-white"
              title="Upload a custom cover to Cloudinary"
            >
              {coverUploading ? "Uploading…" : "⬆ Cover"}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                disabled={coverUploading}
                onChange={(e) => {
                  handleCoverFile(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </label>
          </div>
        </div>
        <select
          value={COVERS.includes(cover) ? cover : "__custom"}
          onChange={(e) => {
            if (e.target.value !== "__custom") setCover(e.target.value);
          }}
          className={`${inputCls} mt-4 text-sm`}
          aria-label="Cover image"
        >
          {COVERS.map((c) => (
            <option key={c} value={c}>
              {c.split("/").pop()}
            </option>
          ))}
          {!COVERS.includes(cover) && (
            <option value="__custom">Custom URL…</option>
          )}
        </select>
        {!COVERS.includes(cover) && (
          <input
            value={cover}
            onChange={(e) => setCover(e.target.value)}
            placeholder="https://…"
            className={`${inputCls} mt-4 font-mono text-sm`}
          />
        )}
        {coverError && <p className="mt-2 text-sm text-red-300">{coverError}</p>}
        {cover && (
          <img
            src={cover}
            alt=""
            className="mt-4 aspect-[16/9] w-full rounded-xl border border-white/10 object-cover"
          />
        )}

        <div className="mt-4">
          <RichEditor
            key={slug ?? "new"}
            initial={content}
            onChange={setContent}
          />
          <p className="mt-2 font-mono text-xs text-white/40">
            What you see is what publishes — saved straight to the database.
          </p>
        </div>

        <Link
          href="/admin?tab=posts"
          className="mt-8 inline-block text-sm text-white/60 hover:text-white"
        >
          ← Back to admin
        </Link>
      </div>
    </main>
  );
};

export default BlogEditor;
