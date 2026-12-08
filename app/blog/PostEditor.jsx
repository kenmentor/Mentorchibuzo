"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import RichEditor from "../../components/RichEditor";

const inputCls =
  "w-full rounded-xl border border-white/10 bg-black-200 px-4 py-3 text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none";

const labelCls =
  "mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-white/40";

const slugify = (s) =>
  String(s || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const PostEditor = ({ initial = null }) => {
  const router = useRouter();
  const isNew = !initial;

  const [allowed, setAllowed] = useState(false);
  const [title, setTitle] = useState(initial?.title || "");
  const [slug, setSlug] = useState(initial?.slug || "");
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [excerpt, setExcerpt] = useState(initial?.excerpt || "");
  const [date, setDate] = useState(
    initial?.date || new Date().toISOString().slice(0, 10)
  );
  const [tags, setTags] = useState((initial?.tags || []).join(", "));
  const [readMinutes, setReadMinutes] = useState(initial?.readMinutes ?? 5);
  const [cover, setCover] = useState(initial?.cover || "");
  const [published, setPublished] = useState(initial?.published !== false);
  const [content, setContent] = useState(initial?.content || "");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/auth/me", { cache: "no-store" })
      .then((r) => {
        if (!r.ok) router.push("/admin/login");
        else setAllowed(true);
      })
      .catch(() => router.push("/admin/login"));
  }, [router]);

  const onTitle = (v) => {
    setTitle(v);
    if (!slugTouched) setSlug(slugify(v));
  };

  const uploadCover = async (file) => {
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: form });
      if (!res.ok) throw new Error();
      const data = await res.json();
      if (!data.url) throw new Error();
      setCover(data.url);
    } catch {
      setError("Cover upload failed — is Cloudinary configured on the server?");
    } finally {
      setUploading(false);
    }
  };

  const save = async () => {
    setError("");
    const finalSlug = slugify(slug);
    if (!title.trim() || !finalSlug) {
      setError("Title and URL slug are required.");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        slug: finalSlug,
        title: title.trim(),
        excerpt,
        date,
        tags: tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        readMinutes: Number(readMinutes) || 5,
        cover,
        content,
        published,
      };
      if (isNew) {
        const res = await fetch("/api/posts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          const d = await res.json().catch(() => null);
          throw new Error(d?.error || "Save failed");
        }
      } else if (finalSlug !== initial.slug) {
        // slug rename: create under the new slug, then remove the old one
        const res = await fetch("/api/posts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          const d = await res.json().catch(() => null);
          throw new Error(d?.error || "Save failed");
        }
        await fetch(`/api/posts/${initial.slug}`, { method: "DELETE" });
      } else {
        const res = await fetch(`/api/posts/${initial.slug}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          const d = await res.json().catch(() => null);
          throw new Error(d?.error || "Save failed");
        }
      }
      router.push(`/blog/${finalSlug}`);
      router.refresh();
    } catch (e) {
      setError(e.message || "Save failed.");
      setSaving(false);
    }
  };

  if (!allowed) return <p className="py-10 text-center text-white-50">Loading…</p>;

  return (
    <div className="flex flex-col gap-5">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-black-100/60">
        {cover ? (
          <div className="relative">
            <img src={cover} alt="" className="aspect-[21/9] w-full object-cover" />
            <button
              type="button"
              onClick={() => setCover("")}
              className="absolute right-3 top-3 cursor-pointer rounded-full bg-black/70 px-3 py-1.5 text-xs font-semibold text-white/80 backdrop-blur hover:text-white"
            >
              Remove cover
            </button>
          </div>
        ) : (
          <label className="flex cursor-pointer flex-col items-center justify-center gap-2 px-4 py-10 text-sm font-semibold text-white/50 hover:text-white">
            {uploading ? "Uploading…" : "＋ Upload cover image (Cloudinary)"}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              disabled={uploading}
              onChange={(e) => {
                uploadCover(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
            <span className="font-mono text-[11px] font-normal text-white/30">
              …or paste a URL below
            </span>
          </label>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="sm:col-span-2">
          <span className={labelCls}>Title</span>
          <input
            value={title}
            onChange={(e) => onTitle(e.target.value)}
            placeholder="Post title"
            className={inputCls}
          />
        </label>
        <label>
          <span className={labelCls}>URL slug</span>
          <input
            value={slug}
            onChange={(e) => {
              setSlug(e.target.value);
              setSlugTouched(true);
            }}
            placeholder="my-post-slug"
            className={`${inputCls} font-mono text-sm`}
          />
        </label>
        <label>
          <span className={labelCls}>Date</span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={`${inputCls} text-sm`}
          />
        </label>
        <label className="sm:col-span-2">
          <span className={labelCls}>Excerpt</span>
          <textarea
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="One or two sentences shown on cards and previews…"
            rows={2}
            className={`${inputCls} text-sm`}
          />
        </label>
        <label>
          <span className={labelCls}>Tags (comma separated)</span>
          <input
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="ai, tutorial"
            className={`${inputCls} text-sm`}
          />
        </label>
        <label>
          <span className={labelCls}>Read minutes</span>
          <input
            type="number"
            min={1}
            value={readMinutes}
            onChange={(e) => setReadMinutes(e.target.value)}
            className={`${inputCls} text-sm`}
          />
        </label>
        <label className="sm:col-span-2">
          <span className={labelCls}>Cover image URL</span>
          <input
            value={cover}
            onChange={(e) => setCover(e.target.value.trim())}
            placeholder="https://…"
            className={`${inputCls} font-mono text-sm`}
          />
        </label>
        <label className="flex cursor-pointer items-center gap-2 text-sm text-white/80 sm:col-span-2">
          <input
            type="checkbox"
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
            className="size-4 accent-white"
          />
          Published (uncheck to keep as draft)
        </label>
      </div>

      <div>
        <span className={labelCls}>Content (markdown)</span>
        <RichEditor initial={content} onChange={setContent} />
      </div>

      {error && <p className="text-sm text-red-300">{error}</p>}

      <div className="flex flex-wrap gap-2 pb-4">
        <button
          type="button"
          onClick={save}
          disabled={saving || uploading}
          className="cursor-pointer rounded-full bg-white px-6 py-2.5 text-sm font-bold text-black disabled:opacity-50"
        >
          {saving ? "Saving…" : isNew ? "Publish post" : "Save changes"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin")}
          className="cursor-pointer rounded-full border border-white/15 px-6 py-2.5 text-sm font-semibold text-white/70 hover:text-white"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default PostEditor;
