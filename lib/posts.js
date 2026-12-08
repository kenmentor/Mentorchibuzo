import { dbConnect } from "./db";
import { Post } from "../models/Post";
import { seedPosts } from "./seed-posts";

const toObj = (doc) => ({
  slug: doc.slug,
  title: doc.title,
  excerpt: doc.excerpt || "",
  date: doc.date || "",
  tags: doc.tags || [],
  readMinutes: doc.readMinutes ?? 5,
  cover: doc.cover || "",
  content: doc.content || "",
  views: doc.views ?? 0,
  published: doc.published !== false,
});

// Public reads always work: Mongo when configured, static seeds otherwise.
export const getAllPosts = async ({ includeUnpublished = false } = {}) => {
  try {
    await dbConnect();
    const filter = includeUnpublished ? {} : { published: true };
    const docs = await Post.find(filter).sort({ date: -1, createdAt: -1 }).lean();
    if (docs.length) return docs.map(toObj);
  } catch {
    /* fall through to seeds */
  }
  return seedPosts;
};

export const getPostBySlug = async (slug) => {
  try {
    await dbConnect();
    const doc = await Post.findOne({ slug }).lean();
    if (doc) return toObj(doc);
  } catch {
    /* fall through */
  }
  return seedPosts.find((p) => p.slug === slug) || null;
};

export const getAllSlugs = async () => (await getAllPosts()).map((p) => p.slug);

export const formatDate = (iso) => {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00");
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};
