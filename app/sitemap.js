import { getAllSlugs, getPostBySlug } from "../lib/posts";

export default async function sitemap() {
  const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const slugs = await getAllSlugs();
  const posts = [];
  for (const slug of slugs) {
    const p = await getPostBySlug(slug);
    if (p) posts.push(p);
  }
  return [
    { url: `${site}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${site}/blog`, changeFrequency: "weekly", priority: 0.8 },
    ...posts.map((p) => ({
      url: `${site}/blog/${p.slug}`,
      lastModified: p.date || undefined,
      changeFrequency: "yearly",
      priority: 0.7,
    })),
  ];
}
