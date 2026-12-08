import { NextResponse } from "next/server";
import { dbConnect } from "../../../lib/db";
import { Post } from "../../../models/Post";
import { getAllPosts } from "../../../lib/posts";
import { getAdminFromRequest } from "../../../lib/auth";

export const GET = async (req) => {
  const { searchParams } = new URL(req.url);
  const admin = await getAdminFromRequest(req);
  const includeUnpublished = searchParams.get("all") === "1" && !!admin;
  const posts = await getAllPosts({ includeUnpublished });
  return NextResponse.json({ posts });
};

export const POST = async (req) => {
  try {
    await dbConnect();
    const body = await req.json();
    if (!body.slug || !body.title) {
      return NextResponse.json({ error: "slug and title required" }, { status: 400 });
    }
    const doc = await Post.findOneAndUpdate(
      { slug: body.slug },
      {
        slug: body.slug,
        title: body.title,
        excerpt: body.excerpt || "",
        date: body.date || "",
        tags: body.tags || [],
        readMinutes: body.readMinutes ?? 5,
        cover: body.cover || "",
        content: body.content || "",
        published: body.published !== false,
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    return NextResponse.json({ ok: true, slug: doc.slug });
  } catch (e) {
    return NextResponse.json({ error: "Save failed" }, { status: 500 });
  }
};


