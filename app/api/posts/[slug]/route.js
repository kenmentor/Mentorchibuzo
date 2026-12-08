import { NextResponse } from "next/server";
import { dbConnect } from "../../../../lib/db";
import { Post } from "../../../../models/Post";
import { getPostBySlug } from "../../../../lib/posts";

export const GET = async (_req, { params }) => {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ post });
};

export const PUT = async (req, { params }) => {
  try {
    await dbConnect();
    const { slug } = await params;
    const body = await req.json();
    const doc = await Post.findOneAndUpdate(
      { slug },
      {
        title: body.title,
        excerpt: body.excerpt || "",
        date: body.date || "",
        tags: body.tags || [],
        readMinutes: body.readMinutes ?? 5,
        cover: body.cover || "",
        content: body.content || "",
        published: body.published !== false,
      },
      { new: true }
    );
    if (!doc) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
};

export const DELETE = async (_req, { params }) => {
  try {
    await dbConnect();
    const { slug } = await params;
    await Post.deleteOne({ slug });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
};


