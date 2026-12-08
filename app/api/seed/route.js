import { NextResponse } from "next/server";
import { dbConnect } from "../../../lib/db";
import { Post } from "../../../models/Post";
import { SiteContent } from "../../../models/SiteContent";
import { seedPosts } from "../../../lib/seed-posts";
import {
  expCards,
  testimonials,
  socialImgs,
  techStackIcons,
  abilities,
  counterItems,
} from "../../../lib/content";
import { DEFAULT_PROJECTS } from "../../../lib/projects-data";

// One-click import of the static site into Mongo. Safe to re-run (upserts).
export const POST = async () => {
  try {
    await dbConnect();
    for (const p of seedPosts) {
      await Post.findOneAndUpdate({ slug: p.slug }, { $setOnInsert: p }, { upsert: true });
    }
    const seeds = {
      projects: DEFAULT_PROJECTS,
      expCards,
      testimonials,
      socialImgs,
      techStackIcons,
      abilities,
      counterItems,
    };
    for (const [key, data] of Object.entries(seeds)) {
      await SiteContent.findOneAndUpdate(
        { key },
        { $setOnInsert: { key, data } },
        { upsert: true }
      );
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: "Seed failed" }, { status: 500 });
  }
};


