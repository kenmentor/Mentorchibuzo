import mongoose from "mongoose";

// One doc per path per day: { path, day: "2026-01-15", views }
const VisitSchema = new mongoose.Schema(
  {
    path: { type: String, required: true, index: true },
    day: { type: String, required: true, index: true },
    views: { type: Number, default: 0 },
  },
  { collection: "mc_visits" }
);

VisitSchema.index({ path: 1, day: 1 }, { unique: true });

export const Visit =
  mongoose.models.McVisit || mongoose.model("McVisit", VisitSchema);
