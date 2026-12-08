import mongoose from "mongoose";

// One doc per site section: { key: "projects" | "expCards" | ..., data: [...] }
const SiteContentSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, index: true },
    data: { type: mongoose.Schema.Types.Mixed, default: [] },
  },
  { timestamps: true, collection: "mc_content" }
);

export const SiteContent =
  mongoose.models.McContent || mongoose.model("McContent", SiteContentSchema);
