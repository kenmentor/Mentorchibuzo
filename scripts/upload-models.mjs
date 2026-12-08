import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import { v2 as cloudinary } from "cloudinary";

const root = process.cwd();
const loadEnv = () => {
  const env = {};
  for (const line of fs.readFileSync(path.join(root, ".env.local"), "utf8").split("\n")) {
    const i = line.indexOf("=");
    if (i > 0) env[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return env;
};

const env = loadEnv();
cloudinary.config({
  cloud_name: env.CLOUDINARY_CLOUD_NAME,
  api_key: env.CLOUDINARY_API_KEY,
  api_secret: env.CLOUDINARY_API_SECRET,
});

const files = [
  "react_logo-transformed.glb",
  "python-transformed.glb",
  "node-transformed.glb",
  "git-svg-transformed.glb",
  "computer-optimized-transformed.glb",
];

const urls = {};
for (const f of files) {
  const res = await cloudinary.uploader.upload(path.join(root, "public/models", f), {
    public_id: `mentorchibuzo/models/${f.replace(".glb", "")}`,
    resource_type: "raw",
    overwrite: true,
  });
  urls[`/models/${f}`] = res.secure_url;
  console.log("ok", f);
}

await mongoose.connect(env.MONGODB_URI);
const SiteContent =
  mongoose.models.McContent ||
  mongoose.model(
    "McContent",
    new mongoose.Schema({ key: String, data: mongoose.Schema.Types.Mixed }, { collection: "mc_content" })
  );

const doc = await SiteContent.findOne({ key: "techStackIcons" });
if (doc) {
  for (const item of doc.data) {
    if (item.modelPath && urls[item.modelPath]) {
      console.log("remap", item.modelPath);
      item.modelPath = urls[item.modelPath];
    }
  }
  await SiteContent.updateOne({ key: "techStackIcons" }, { $set: { data: doc.data } });
}

console.log("COMPUTER_URL=" + urls["/models/computer-optimized-transformed.glb"]);
await mongoose.disconnect();
