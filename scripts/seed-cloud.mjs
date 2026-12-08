// One-shot production seed: uploads every site image to Cloudinary,
// then seeds MongoDB with posts + all site sections pointing at the CDN URLs.
// Usage: node scripts/seed-cloud.mjs
// Reads credentials from .env.local (never commit that file).
import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import { v2 as cloudinary } from "cloudinary";

const root = process.cwd();
const loadEnv = () => {
  const env = {};
  try {
    const raw = fs.readFileSync(path.join(root, ".env.local"), "utf8");
    for (const line of raw.split("\n")) {
      const i = line.indexOf("=");
      if (i > 0) env[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
  } catch { /* no env file */ }
  return env;
};

const env = loadEnv();
for (const k of ["MONGODB_URI", "CLOUDINARY_CLOUD_NAME", "CLOUDINARY_API_KEY", "CLOUDINARY_API_SECRET"]) {
  if (!env[k]) {
    console.error(`Missing ${k} in .env.local`);
    process.exit(1);
  }
}

cloudinary.config({
  cloud_name: env.CLOUDINARY_CLOUD_NAME,
  api_key: env.CLOUDINARY_API_KEY,
  api_secret: env.CLOUDINARY_API_SECRET,
});

const SKIP = [/readme/i, /screen\.mp4/i, /person\.png$/i, /jsm-logo/i];
const IMAGE_EXT = new Set([".png", ".jpg", ".jpeg", ".svg", ".webp", ".gif"]);

const collectImages = (dir, base = "") => {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    const rel = `${base}/${e.name}`;
    if (e.isDirectory()) out.push(...collectImages(full, rel));
    else if (IMAGE_EXT.has(path.extname(e.name).toLowerCase())) out.push({ full, rel });
  }
  return out;
};

const { seedPosts } = await import("../lib/seed-posts.js");
const { DEFAULT_PROJECTS } = await import("../lib/projects-data.js");
const content = await import("../lib/content.js");

const SECTIONS = {
  projects: DEFAULT_PROJECTS,
  expCards: content.expCards,
  testimonials: content.testimonials,
  socialImgs: content.socialImgs,
  techStackIcons: content.techStackIcons,
  abilities: content.abilities,
  counterItems: content.counterItems,
};

const usedIds = new Set();
const urlMap = {};

console.log("Uploading images to Cloudinary…");
for (const { full, rel } of collectImages(path.join(root, "public/images"), "")) {
  if (SKIP.some((re) => re.test(rel))) {
    console.log(`  skip  ${rel}`);
    continue;
  }
  const stat = fs.statSync(full);
  if (stat.size === 0) {
    console.log(`  skip (empty) ${rel}`);
    continue;
  }
  const base = rel.replace(/\//g, "-").replace(/\.[a-z0-9]+$/i, "");
  let id = base;
  let n = 2;
  while (usedIds.has(id)) id = `${base}-${n++}`;
  usedIds.add(id);
  const res = await cloudinary.uploader.upload(full, {
    public_id: `mentorchibuzo/${id}`,
    overwrite: true,
    resource_type: "auto",
  });
  urlMap[`/images${rel}`] = res.secure_url;
  console.log(`  ok    /images${rel} -> ${res.secure_url.slice(0, 80)}…`);
}

const swapUrls = (value) => {
  if (typeof value === "string") {
    for (const [local, remote] of Object.entries(urlMap)) {
      if (value === local) return remote;
    }
    return value;
  }
  if (Array.isArray(value)) return value.map(swapUrls);
  if (value && typeof value === "object") {
    const o = {};
    for (const [k, v] of Object.entries(value)) o[k] = swapUrls(v);
    return o;
  }
  return value;
};

console.log("\nSeeding MongoDB…");
await mongoose.connect(env.MONGODB_URI);
const db = mongoose.connection.db;

await db.collection("mc_posts").deleteMany({});
const posts = seedPosts.map((p) => ({ ...swapUrls(p), views: 0, published: true }));
await db.collection("mc_posts").insertMany(posts);
console.log(`  mc_posts: ${posts.length} posts`);

await db.collection("mc_content").deleteMany({});
for (const [key, data] of Object.entries(SECTIONS)) {
  await db.collection("mc_content").insertOne({ key, data: swapUrls(data), updatedAt: new Date() });
  console.log(`  mc_content: ${key} (${data.length} items)`);
}

await mongoose.disconnect();
console.log("\nDone. Everything now loads from Cloudinary + MongoDB.");
console.log(`Images uploaded: ${Object.keys(urlMap).length}`);
