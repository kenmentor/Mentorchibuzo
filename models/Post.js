import mongoose from "mongoose";

const PostSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    excerpt: { type: String, default: "" },
    date: { type: String, default: "" },
    tags: { type: [String], default: [] },
    readMinutes: { type: Number, default: 5 },
    cover: { type: String, default: "" },
    content: { type: String, default: "" },
    views: { type: Number, default: 0 },
    published: { type: Boolean, default: true },
  },
  { timestamps: true, collection: "mc_posts" }
);

export const Post =
  mongoose.models.McPost || mongoose.model("McPost", PostSchema);
