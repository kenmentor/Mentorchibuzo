"use client";
import { useEffect, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import { StarterKit } from "@tiptap/starter-kit";
import { Markdown } from "@tiptap/markdown";
import { Image } from "@tiptap/extension-image";
import { Link } from "@tiptap/extension-link";
import { Underline } from "@tiptap/extension-underline";
import { TextAlign } from "@tiptap/extension-text-align";
import { Placeholder } from "@tiptap/extension-placeholder";
import { Table } from "@tiptap/extension-table";
import { TableRow } from "@tiptap/extension-table-row";
import { TableHeader } from "@tiptap/extension-table-header";
import { TableCell } from "@tiptap/extension-table-cell";

import { SITE_IMAGES } from "../lib/media";

const uploadImage = async (file) => {
  const form = new FormData();
  form.append("file", file);
  const res = await fetch("/api/upload", { method: "POST", body: form });
  if (!res.ok) throw new Error("upload-failed");
  const data = await res.json();
  if (!data.url) throw new Error("upload-failed");
  return data.url;
};

const barBtn =
  "cursor-pointer rounded-lg px-2.5 py-1.5 text-sm font-bold text-white/60 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white";
const barBtnActive = "bg-white/15 text-white";

const RichEditor = ({ initial, onChange }) => {
  const [linkOpen, setLinkOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [imgOpen, setImgOpen] = useState(false);
  const [imgUrl, setImgUrl] = useState("");
  const [imgSearch, setImgSearch] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const siteImages = SITE_IMAGES.filter((src) =>
    src.toLowerCase().includes(imgSearch.trim().toLowerCase())
  );

  const handleFile = async (file) => {
    if (!file) return;
    setUploadError("");
    setUploading(true);
    try {
      const url = await uploadImage(file);
      insertImage(url);
    } catch (err) {
      setUploadError("Upload failed — is Cloudinary configured on the server?");
    } finally {
      setUploading(false);
    }
  };
  const [tableOpen, setTableOpen] = useState(false);
  const [tableSize, setTableSize] = useState({ rows: 0, cols: 0 });

  const MAX_COLS = 8;
  const MAX_ROWS = 6;

  const insertTable = (rows, cols) => {
    editor
      ?.chain()
      .focus()
      .insertTable({ rows, cols, withHeaderRow: true })
      .run();
    setTableOpen(false);
    setTableSize({ rows: 0, cols: 0 });
  };

  const editor = useEditor({
    extensions: [
      StarterKit,
      Markdown,
      Underline,
      Link.configure({ openOnClick: false, autolink: true }),
      Image.configure({ allowBase64: false }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Placeholder.configure({ placeholder: "Start writing your story…" }),
      Table.configure({ resizable: true }),
      TableRow,
      TableHeader,
      TableCell,
    ],
    content: initial || "",
    contentType: "markdown",
    editorProps: {
      attributes: { class: "blog-body tiptap-pad focus:outline-none" },
    },
    onUpdate: ({ editor }) => onChange(editor.getMarkdown()),
  });

  // push outside changes (switching posts) into the editor
  useEffect(() => {
    if (editor && initial !== undefined) {
      const current = editor.getMarkdown();
      if (current !== initial) {
        editor.commands.setContent(initial, { contentType: "markdown" });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editor]);

  if (!editor) return null;

  const btn = (active) => `${barBtn} ${active ? barBtnActive : ""}`;

  const applyLink = () => {
    if (!linkUrl.trim()) {
      editor.chain().focus().unsetLink().run();
    } else {
      const url = linkUrl.trim();
      editor
        .chain()
        .focus()
        .setLink({ href: url.startsWith("http") ? url : `https://${url}` })
        .run();
    }
    setLinkOpen(false);
    setLinkUrl("");
  };

  const insertImage = (src) => {
    if (!src.trim()) return;
    editor.chain().focus().setImage({ src: src.trim() }).run();
    setImgOpen(false);
    setImgUrl("");
  };

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-black-100">
      <div
        role="toolbar"
        aria-label="Format post"
        className="flex flex-wrap items-center gap-0.5 border-b border-white/10 bg-black-200/60 p-1.5"
      >
        <button type="button" title="Bold" onClick={() => editor.chain().focus().toggleBold().run()} className={btn(editor.isActive("bold"))}>B</button>
        <button type="button" title="Italic" onClick={() => editor.chain().focus().toggleItalic().run()} className={btn(editor.isActive("italic"))}>I</button>
        <button type="button" title="Underline" onClick={() => editor.chain().focus().toggleUnderline().run()} className={btn(editor.isActive("underline"))}>U</button>
        <span className="mx-1 h-5 w-px bg-white/10" />
        <button type="button" title="Heading" onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} className={btn(editor.isActive("heading", { level: 2 }))}>H2</button>
        <button type="button" title="Quote" onClick={() => editor.chain().focus().toggleBlockquote().run()} className={btn(editor.isActive("blockquote"))}>❝</button>
        <button type="button" title="Bullet list" onClick={() => editor.chain().focus().toggleBulletList().run()} className={btn(editor.isActive("bulletList"))}>•</button>
        <button type="button" title="Numbered list" onClick={() => editor.chain().focus().toggleOrderedList().run()} className={btn(editor.isActive("orderedList"))}>1.</button>
        <button type="button" title="Code block" onClick={() => editor.chain().focus().toggleCodeBlock().run()} className={btn(editor.isActive("codeBlock"))}>&lt;&gt;</button>
        <span className="mx-1 h-5 w-px bg-white/10" />
        <button
          type="button"
          title="Link"
          onClick={() => {
            setImgOpen(false);
            setTableOpen(false);
            if (editor.isActive("link")) editor.chain().focus().unsetLink().run();
            else {
              setLinkUrl(editor.getAttributes("link").href || "");
              setLinkOpen((o) => !o);
            }
          }}
          className={btn(editor.isActive("link") || linkOpen)}
        >
          🔗
        </button>
        <button
          type="button"
          title="Image"
          onClick={() => {
            setLinkOpen(false);
            setTableOpen(false);
            setImgOpen((o) => !o);
          }}
          className={btn(imgOpen)}
        >
          🖼
        </button>
        <button
          type="button"
          title="Insert table"
          aria-expanded={tableOpen}
          onClick={() => {
            setLinkOpen(false);
            setImgOpen(false);
            setTableOpen((o) => !o);
          }}
          className={btn(tableOpen)}
        >
          ▦
        </button>
        <span className="mx-1 h-5 w-px bg-white/10" />
        <button type="button" title="Undo" onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().undo()} className={btn(false)}>↩</button>
        <button type="button" title="Redo" onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().redo()} className={btn(false)}>↪</button>
      </div>

      {linkOpen && (
        <div className="flex gap-2 border-b border-white/10 bg-black-200/40 p-2">
          <input
            autoFocus
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && applyLink()}
            placeholder="https://…"
            className="w-full rounded-lg border border-white/10 bg-black-100 px-3 py-2 text-sm text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none"
          />
          <button type="button" onClick={applyLink} className="shrink-0 cursor-pointer rounded-lg bg-white px-4 text-sm font-bold text-black">
            Apply
          </button>
        </div>
      )}

      {tableOpen && (
        <div className="border-b border-white/10 bg-black-200/40 p-3">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
            {tableSize.rows > 0
              ? `${tableSize.cols} × ${tableSize.rows} table`
              : "Pick table size"}
          </p>
          <div
            className="grid w-fit gap-1"
            style={{ gridTemplateColumns: `repeat(${MAX_COLS}, minmax(0, 1fr))` }}
            onMouseLeave={() => setTableSize({ rows: 0, cols: 0 })}
          >
            {Array.from({ length: MAX_ROWS * MAX_COLS }).map((_, i) => {
              const r = Math.floor(i / MAX_COLS) + 1;
              const c = (i % MAX_COLS) + 1;
              const lit = r <= tableSize.rows && c <= tableSize.cols;
              return (
                <button
                  key={i}
                  type="button"
                  aria-label={`Insert ${c} by ${r} table`}
                  onMouseEnter={() => setTableSize({ rows: r, cols: c })}
                  onFocus={() => setTableSize({ rows: r, cols: c })}
                  onClick={() => insertTable(r, c)}
                  className={`size-5 rounded-[4px] border transition-colors ${
                    lit
                      ? "border-white bg-white/70"
                      : "border-white/20 bg-transparent hover:border-white/50"
                  }`}
                />
              );
            })}
          </div>
        </div>
      )}

      {imgOpen && (
        <div className="border-b border-white/10 bg-black-200/40 p-3">
          <input
            value={imgSearch}
            onChange={(e) => setImgSearch(e.target.value)}
            placeholder="Search site images…"
            className="mb-2 w-full rounded-lg border border-white/10 bg-black-100 px-3 py-2 text-sm text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none"
          />
          <div className="mb-3 grid max-h-44 grid-cols-4 gap-2 overflow-y-auto sm:grid-cols-7">
            {siteImages.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => insertImage(c)}
                title={c}
                className="cursor-pointer overflow-hidden rounded-lg border border-white/10 hover:border-white/50 focus-visible:outline-2 focus-visible:outline-white"
              >
                <img src={c} alt="" className="aspect-square w-full object-cover" loading="lazy" />
              </button>
            ))}
            {siteImages.length === 0 && (
              <p className="col-span-full py-2 text-center text-sm text-white/40">
                No matches.
              </p>
            )}
          </div>
          <label className="mb-3 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-white/20 px-3 py-2.5 text-sm font-semibold text-white/70 hover:border-white/50 hover:text-white">
            {uploading ? "Uploading…" : "⬆ Upload from device (Cloudinary)"}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              disabled={uploading}
              onChange={(e) => {
                handleFile(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
          </label>
          {uploadError && (
            <p className="mb-3 text-sm text-red-300">{uploadError}</p>
          )}
          <div className="flex gap-2">
            <input
              value={imgUrl}
              onChange={(e) => setImgUrl(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && insertImage(imgUrl)}
              placeholder="…or paste an image URL"
              className="w-full rounded-lg border border-white/10 bg-black-100 px-3 py-2 text-sm text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => insertImage(imgUrl)}
              className="shrink-0 cursor-pointer rounded-lg bg-white px-4 text-sm font-bold text-black"
            >
              Insert
            </button>
          </div>
        </div>
      )}

      <div onClick={() => editor.commands.focus()}>
        <EditorContent editor={editor} />
      </div>
    </div>
  );
};

export default RichEditor;


