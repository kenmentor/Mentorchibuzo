import mongoose from "mongoose";

const AdminSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: "admin" },
    email: { type: String, required: true },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true, collection: "mc_admin" }
);

export const Admin =
  mongoose.models.McAdmin || mongoose.model("McAdmin", AdminSchema);
