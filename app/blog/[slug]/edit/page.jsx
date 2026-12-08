"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import PostEditor from "../../PostEditor";

const EditPostPage = () => {
  const { slug } = useParams();
  const router = useRouter();
  const [post, setPost] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch(`/api/posts/${slug}`, { cache: "no-store" })
      .then((r) => {
        if (r.status === 401) {
          router.push("/admin/login");
          return null;
        }
        if (!r.ok) throw new Error();
        return r.json();
      })
      .then((d) => {
        if (d) setPost(d.post);
      })
      .catch(() => setFailed(true));
  }, [slug, router]);

  if (failed) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center px-5">
        <div className="text-center">
          <p className="text-lg font-bold text-white">Post not found</p>
          <button
            onClick={() => router.push("/admin")}
            className="mt-4 cursor-pointer rounded-full border border-white/15 px-6 py-2.5 text-sm font-semibold text-white/70 hover:text-white"
          >
            Back to admin
          </button>
        </div>
      </main>
    );
  }

  if (!post) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center px-5">
        <p className="text-white-50">Loading…</p>
      </main>
    );
  }

  return (
    <main className="px-5 pb-24 pt-32 md:px-10 md:pt-40">
      <div className="mx-auto w-full max-w-[860px]">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/40">
          Admin · Editing
        </p>
        <h1 className="mt-2 line-clamp-2 text-3xl font-bold text-white md:text-4xl">
          {post.title}
        </h1>
        <div className="mt-6">
          <PostEditor initial={post} />
        </div>
      </div>
    </main>
  );
};

export default EditPostPage;
