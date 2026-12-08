import { NextResponse } from "next/server";
import { dbConnect } from "../../../lib/db";
import { Visit } from "../../../models/Visit";
import { Post } from "../../../models/Post";

const dayOf = (d = new Date()) => d.toISOString().slice(0, 10);

// Fire-and-forget pageview tracking. Never fails the request.
export const POST = async (req) => {
  try {
    const { path } = await req.json();
    if (!path || typeof path !== "string") {
      return NextResponse.json({ ok: true });
    }
    await dbConnect();
    const clean = path.slice(0, 200);
    await Visit.updateOne(
      { path: clean, day: dayOf() },
      { $inc: { views: 1 } },
      { upsert: true }
    );
    const m = clean.match(/^\/blog\/([\w-]+)\/?$/);
    if (m) {
      await Post.updateOne({ slug: m[1] }, { $inc: { views: 1 } });
    }
  } catch {
    /* analytics must never break the page */
  }
  return NextResponse.json({ ok: true });
};


