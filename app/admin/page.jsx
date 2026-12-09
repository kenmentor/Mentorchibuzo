"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const inputCls =
  "w-full rounded-lg border border-white/10 bg-black-200 px-3 py-2 text-sm text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none";

const READONLY = new Set(["_id", "__v", "createdAt", "updatedAt"]);

const FieldEditor = ({ label, value, onChange }) => {
  if (Array.isArray(value) && value.every((v) => typeof v === "string")) {
    return (
      <label className="block">
        <span className="mb-1 block font-mono text-[11px] uppercase tracking-wider text-white/40">
          {label} (one per line)
        </span>
        <textarea
          value={value.join("\n")}
          onChange={(e) =>
            onChange(e.target.value.split("\n").map((s) => s.trim()).filter(Boolean))
          }
          rows={Math.min(6, Math.max(2, value.length + 1))}
          className={`${inputCls} font-mono text-xs`}
        />
      </label>
    );
  }
  if (typeof value === "number") {
    return (
      <label className="block">
        <span className="mb-1 block font-mono text-[11px] uppercase tracking-wider text-white/40">
          {label}
        </span>
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className={inputCls}
        />
      </label>
    );
  }
  if (typeof value === "boolean") {
    return (
      <label className="flex cursor-pointer items-center gap-2 text-sm text-white/80">
        <input
          type="checkbox"
          checked={value}
          onChange={(e) => onChange(e.target.checked)}
          className="size-4 accent-white"
        />
        {label}
      </label>
    );
  }
  if (typeof value === "string") {
    const long = value.length > 80 || value.includes("\n");
    return (
      <label className="block">
        <span className="mb-1 block font-mono text-[11px] uppercase tracking-wider text-white/40">
          {label}
        </span>
        {long ? (
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            rows={3}
            className={`${inputCls} text-sm`}
          />
        ) : (
          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={`${inputCls} text-sm`}
          />
        )}
      </label>
    );
  }
  return (
    <label className="block">
      <span className="mb-1 block font-mono text-[11px] uppercase tracking-wider text-white/40">
        {label} (JSON)
      </span>
      <textarea
        defaultValue={JSON.stringify(value, null, 1)}
        onBlur={(e) => {
          try {
            onChange(JSON.parse(e.target.value));
          } catch {
            /* keep old value on invalid JSON */
          }
        }}
        rows={3}
        className={`${inputCls} font-mono text-xs`}
      />
    </label>
  );
};

const ItemCard = ({ item, onChange, onDelete, onMove, first, last }) => (
  <div className="rounded-2xl border border-white/10 bg-black-100/60 p-4">
    <div className="mb-3 flex items-center justify-end gap-2">
      <button
        onClick={() => onMove(-1)}
        disabled={first}
        title="Move up"
        className="cursor-pointer rounded-lg px-2 py-1 text-white/60 hover:bg-white/10 hover:text-white disabled:opacity-30"
      >
        ↑
      </button>
      <button
        onClick={() => onMove(1)}
        disabled={last}
        title="Move down"
        className="cursor-pointer rounded-lg px-2 py-1 text-white/60 hover:bg-white/10 hover:text-white disabled:opacity-30"
      >
        ↓
      </button>
      <button
        onClick={onDelete}
        className="cursor-pointer rounded-lg px-2 py-1 text-sm text-red-300/80 hover:bg-red-500/10 hover:text-red-200"
      >
        Delete
      </button>
    </div>
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {Object.entries(item)
        .filter(([k]) => !READONLY.has(k))
        .map(([k, v]) => (
          <div key={k} className="sm:col-span-2">
            <FieldEditor label={k} value={v} onChange={(nv) => onChange({ ...item, [k]: nv })} />
          </div>
        ))}
    </div>
  </div>
);

const emptyFor = (section) => {
  const shapes = {
    projects: { id: `piece-${Date.now()}`, src: "/images/project1.png", title: "New piece", detail: "", category: "Fullstack", h: 480 },
    expCards: { title: "New role", date: "2026 - Present", review: "", imgPath: "/images/exp1.png", logoPath: "/images/logo1.png", responsibilities: [""] },
    testimonials: { name: "Name", mentions: "@handle", review: "", imgPath: "/images/client1.png" },
    socialImgs: { name: "link", imgPath: "/images/x.png", url: "https://" },
    techStackIcons: { name: "New Skill", modelPath: "", scale: 1, rotation: [0, 0, 0] },
    abilities: { imgPath: "/images/seo.png", title: "New strength", desc: "" },
    counterItems: { value: 1, suffix: "+", label: "New metric" },
  };
  return shapes[section] ?? { title: "New item" };
};

const AdminPage = () => {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState("posts");
  const [posts, setPosts] = useState([]);
  const [sections, setSections] = useState({});
  const [activeSection, setActiveSection] = useState("projects");
  const [stats, setStats] = useState(null);
  const [messages, setMessages] = useState([]);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me", { cache: "no-store" })
      .then((r) => {
        if (!r.ok) router.push("/admin/login");
        return r.json();
      })
      .then((d) => d?.email && setUser(d.email))
      .catch(() => router.push("/admin/login"));
  }, [router]);

  const loadPosts = useCallback(async () => {
    const res = await fetch("/api/posts?all=1", { cache: "no-store" });
    if (res.ok) setPosts((await res.json()).posts || []);
  }, []);

  const loadContent = useCallback(async () => {
    const res = await fetch("/api/content", { cache: "no-store" });
    if (res.ok) setSections((await res.json()).sections || {});
  }, []);

  const loadStats = useCallback(async () => {
    const res = await fetch("/api/stats", { cache: "no-store" });
    if (res.ok) setStats(await res.json());
  }, []);

  const loadMessages = useCallback(async () => {
    const res = await fetch("/api/contact", { cache: "no-store" });
    if (res.ok) setMessages((await res.json()).messages || []);
  }, []);

  useEffect(() => {
    loadPosts();
    loadContent();
    loadStats();
    loadMessages();
  }, [loadPosts, loadContent, loadStats, loadMessages]);

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
  };

  const saveSection = async () => {
    setSaving(true);
    await fetch("/api/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: activeSection, data: sections[activeSection] || [] }),
    });
    setSaving(false);
    setDirty(false);
  };

  const resetSection = async () => {
    if (!window.confirm(`Reset "${activeSection}" to the built-in defaults?`)) return;
    await fetch(`/api/content?key=${activeSection}`, { method: "DELETE" });
    await loadContent();
    setDirty(false);
  };

  const seed = async () => {
    setSeeding(true);
    await fetch("/api/seed", { method: "POST" });
    await Promise.all([loadPosts(), loadContent()]);
    setSeeding(false);
  };

  const updateItem = (idx, next) => {
    setSections((s) => {
      const list = [...(s[activeSection] || [])];
      list[idx] = next;
      return { ...s, [activeSection]: list };
    });
    setDirty(true);
  };

  const deleteItem = (idx) => {
    if (!window.confirm("Delete this item?")) return;
    setSections((s) => {
      const list = [...(s[activeSection] || [])];
      list.splice(idx, 1);
      return { ...s, [activeSection]: list };
    });
    setDirty(true);
  };

  const moveItem = (idx, dir) => {
    setSections((s) => {
      const list = [...(s[activeSection] || [])];
      const j = idx + dir;
      if (j < 0 || j >= list.length) return s;
      [list[idx], list[j]] = [list[j], list[idx]];
      return { ...s, [activeSection]: list };
    });
    setDirty(true);
  };

  const addItem = () => {
    setSections((s) => ({
      ...s,
      [activeSection]: [...(s[activeSection] || []), emptyFor(activeSection)],
    }));
    setDirty(true);
  };

  const deletePost = async (slug, title) => {
    if (!window.confirm(`Delete "${title}" permanently?`)) return;
    await fetch(`/api/posts/${slug}`, { method: "DELETE" });
    loadPosts();
  };

  const markMessage = async (id, read) => {
    await fetch(`/api/contact/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ read }),
    });
    loadMessages();
  };

  const deleteMessage = async (id) => {
    if (!window.confirm("Delete this message permanently?")) return;
    await fetch(`/api/contact/${id}`, { method: "DELETE" });
    loadMessages();
  };

  const unread = messages.filter((m) => !m.read).length;

  const togglePublished = async (post) => {
    await fetch(`/api/posts/${post.slug}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...post, published: !post.published }),
    });
    loadPosts();
  };

  const maxViews = Math.max(1, ...(stats?.series.map((d) => d.views) || [0]));

  return (
    <main className="px-5 pb-24 pt-32 md:px-10 md:pt-40">
      <div className="mx-auto w-full max-w-[1000px]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold text-white md:text-4xl">Admin</h1>
            {user && <p className="mt-1 font-mono text-xs text-white/40">{user}</p>}
          </div>
          <div className="flex gap-2">
            <button
              onClick={seed}
              disabled={seeding}
              title="Import the built-in static site into MongoDB"
              className="cursor-pointer rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white/70 hover:text-white disabled:opacity-50"
            >
              {seeding ? "Seeding…" : "Seed from site"}
            </button>
            <button
              onClick={logout}
              className="cursor-pointer rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white/70 hover:text-white"
            >
              Log out
            </button>
          </div>
        </div>

        <div className="mt-6 flex gap-2 border-b border-white/10 pb-3">
          {["posts", "content", "analytics", "messages"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`cursor-pointer rounded-full px-4 py-2 text-sm font-bold capitalize ${
                tab === t ? "bg-white text-black" : "text-white/60 hover:text-white"
              }`}
            >
              {t}
              {t === "messages" && unread > 0 && (
                <span className={`ml-1.5 rounded-full px-2 py-0.5 text-xs font-bold ${tab === t ? "bg-black text-white" : "bg-white text-black"}`}>
                  {unread}
                </span>
              )}
            </button>
          ))}
        </div>

        {tab === "posts" && (
          <div className="mt-6">
            <div className="mb-4 flex justify-end">
              <Link
                href="/blog/new"
                className="cursor-pointer rounded-full bg-white px-4 py-2 text-sm font-bold text-black"
              >
                + New post
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {posts.map((p) => (
                <div
                  key={p.slug}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-black-100/60 transition-colors hover:border-white/25"
                >
                  <div className="relative h-40 w-full overflow-hidden bg-black-200">
                    {p.cover ? (
                      <img
                        src={p.cover}
                        alt=""
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex size-full items-center justify-center font-mono text-xs uppercase tracking-widest text-white/25">
                        No cover
                      </div>
                    )}
                    <span
                      className={`absolute left-3 top-3 rounded-full px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider ${
                        p.published === false
                          ? "bg-amber-400/90 text-black"
                          : "bg-emerald-400/90 text-black"
                      }`}
                    >
                      {p.published === false ? "Draft" : "Live"}
                    </span>
                    <span className="absolute right-3 top-3 rounded-full bg-black/70 px-2.5 py-1 font-mono text-[11px] text-white/80 backdrop-blur">
                      {p.views ?? 0} views
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="line-clamp-1 font-bold text-white">{p.title}</p>
                    {p.excerpt && (
                      <p className="mt-1 line-clamp-2 text-sm text-white/50">{p.excerpt}</p>
                    )}
                    <p className="mt-2 truncate font-mono text-xs text-white/40">
                      /blog/{p.slug}
                      {p.date ? ` · ${p.date}` : ""}
                      {p.readMinutes ? ` · ${p.readMinutes} min` : ""}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button onClick={() => togglePublished(p)} className="cursor-pointer rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-white/70 hover:text-white">
                        {p.published === false ? "Publish" : "Hide"}
                      </button>
                      <Link href={`/blog/${p.slug}/edit`} className="cursor-pointer rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-white/70 hover:text-white">
                        Edit
                      </Link>
                      <button onClick={() => deletePost(p.slug, p.title)} className="cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold text-red-300/80 hover:text-red-200">
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {posts.length === 0 && (
                <p className="py-10 text-center text-white-50">
                  No posts yet. Hit “Seed from site” or write a new one.
                </p>
              )}
            </div>
          </div>
        )}

        {tab === "content" && (
          <div className="mt-6">
            <div className="flex flex-wrap gap-2">
              {Object.keys(sections).map((k) => (
                <button
                  key={k}
                  onClick={() => { setActiveSection(k); setDirty(false); }}
                  className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold ${
                    activeSection === k ? "bg-white text-black" : "border border-white/10 text-white/60 hover:text-white"
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button onClick={addItem} className="cursor-pointer rounded-full bg-white px-4 py-2 text-sm font-bold text-black">
                + Add item
              </button>
              <button onClick={saveSection} disabled={!dirty || saving} className="cursor-pointer rounded-full border border-emerald-400/40 px-4 py-2 text-sm font-bold text-emerald-300 disabled:opacity-40">
                {saving ? "Saving…" : dirty ? "● Save changes" : "Saved"}
              </button>
              <button onClick={resetSection} className="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-white/50 hover:text-white">
                Reset to defaults
              </button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
              {(sections[activeSection] || []).map((item, i, arr) => (
                <ItemCard
                  key={i}
                  item={item}
                  onChange={(n) => updateItem(i, n)}
                  onDelete={() => deleteItem(i)}
                  onMove={(d) => moveItem(i, d)}
                  first={i === 0}
                  last={i === arr.length - 1}
                />
              ))}
            </div>
            {(sections[activeSection] || []).length === 0 && (
              <p className="py-10 text-center text-white-50">Empty. Add items or seed.</p>
            )}
          </div>
        )}

        {tab === "analytics" && (
          <div className="mt-6">
            {!stats ? (
              <p className="text-white-50">Loading…</p>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <div className="rounded-2xl border border-white/10 bg-black-100/60 p-5">
                    <p className="font-mono text-xs uppercase tracking-widest text-white/40">30-day views</p>
                    <p className="mt-1 text-3xl font-bold text-white">{stats.total}</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black-100/60 p-5">
                    <p className="font-mono text-xs uppercase tracking-widest text-white/40">Posts tracked</p>
                    <p className="mt-1 text-3xl font-bold text-white">{stats.topPosts.length}</p>
                  </div>
                </div>
                <h2 className="mt-8 text-lg font-bold text-white">Last 30 days</h2>
                <div className="mt-3 flex h-32 items-end gap-1 rounded-2xl border border-white/10 bg-black-100/60 p-4">
                  {stats.series.map((d) => (
                    <div
                      key={d.day}
                      title={`${d.day}: ${d.views}`}
                      className="flex-1 rounded-sm bg-white/70 transition-all hover:bg-white"
                      style={{ height: `${Math.max(3, (d.views / maxViews) * 100)}%` }}
                    />
                  ))}
                </div>
                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <h2 className="text-lg font-bold text-white">Top pages</h2>
                    <div className="mt-3 flex flex-col gap-2">
                      {stats.topPages.map((p) => (
                        <div key={p._id} className="flex items-center justify-between rounded-xl border border-white/10 bg-black-100/60 px-4 py-2.5">
                          <span className="truncate font-mono text-sm text-white/80">{p._id}</span>
                          <span className="ml-3 font-bold text-white">{p.views}</span>
                        </div>
                      ))}
                      {stats.topPages.length === 0 && (
                        <p className="text-sm text-white-50">No visits recorded yet. Browse the site and they appear here.</p>
                      )}
                    </div>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">Top posts</h2>
                    <div className="mt-3 flex flex-col gap-2">
                      {stats.topPosts.map((p) => (
                        <Link key={p.slug} href={`/blog/${p.slug}`} className="flex items-center justify-between rounded-xl border border-white/10 bg-black-100/60 px-4 py-2.5 hover:border-white/30">
                          <span className="truncate text-sm font-semibold text-white/80">{p.title}</span>
                          <span className="ml-3 font-bold text-white">{p.views}</span>
                        </Link>
                      ))}
                      {stats.topPosts.length === 0 && (
                        <p className="text-sm text-white-50">No post views yet.</p>
                      )}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {tab === "messages" && (
          <div className="mt-6 flex flex-col gap-3">
            {messages.map((m) => (
              <div
                key={m._id}
                className={`rounded-2xl border p-4 transition-colors ${
                  m.read
                    ? "border-white/10 bg-black-100/60"
                    : "border-white/25 bg-black-100"
                }`}
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <p className="font-bold text-white">{m.name}</p>
                  <a
                    href={`mailto:${m.email}`}
                    className="truncate font-mono text-xs text-white/50 hover:text-white"
                  >
                    {m.email}
                  </a>
                  <span className="ml-auto flex items-center gap-2 font-mono text-[11px] text-white/30">
                    {!m.read && (
                      <span className="rounded-full bg-white px-2 py-0.5 font-bold text-black">
                        new
                      </span>
                    )}
                    {m.createdAt
                      ? new Date(m.createdAt).toLocaleString()
                      : ""}
                  </span>
                </div>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-white/80">
                  {m.message}
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => markMessage(m._id, !m.read)}
                    className="cursor-pointer rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-white/70 hover:text-white"
                  >
                    {m.read ? "Mark unread" : "Mark read"}
                  </button>
                  <button
                    onClick={() => deleteMessage(m._id)}
                    className="cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold text-red-300/80 hover:text-red-200"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
            {messages.length === 0 && (
              <p className="py-10 text-center text-white-50">
                No messages yet. New contact form submissions land here.
              </p>
            )}
          </div>
        )}
      </div>
    </main>
  );
};

export default AdminPage;
