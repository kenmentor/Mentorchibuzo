import fs from "fs";
import mongoose from "mongoose";

const loadEnv = () => {
  const env = {};
  for (const line of fs.readFileSync(".env.local", "utf8").split("\n")) {
    const i = line.indexOf("=");
    if (i > 0) env[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return env;
};

const env = loadEnv();
await mongoose.connect(env.MONGODB_URI);
const McContent =
  mongoose.models.McContent ||
  mongoose.model(
    "McContent",
    new mongoose.Schema({ key: String, data: mongoose.Schema.Types.Mixed }, { collection: "mc_content" })
  );

const doc = await McContent.findOne({ key: "techStackIcons" });
for (const item of doc.data) {
  if (typeof item.modelPath === "string" && item.modelPath.includes("cloudinary")) {
    const m = item.modelPath.match(/models\/([a-z0-9-]+)(\.glb)?/i);
    if (m) {
      item.modelPath = `/models/${m[1]}.glb`;
      console.log("reverted", item.name, "->", item.modelPath);
    }
  }
}
await McContent.updateOne({ key: "techStackIcons" }, { $set: { data: doc.data } });
await mongoose.disconnect();
console.log("done");
