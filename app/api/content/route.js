import { NextResponse } from "next/server";
import { getSection, setSection, resetSection, SECTIONS } from "../../../lib/site";

export const GET = async (req) => {
  const { searchParams } = new URL(req.url);
  const key = searchParams.get("key");
  if (key) {
    if (!(key in SECTIONS)) {
      return NextResponse.json({ error: "Unknown section" }, { status: 400 });
    }
    return NextResponse.json({ key, data: await getSection(key) });
  }
  const all = {};
  for (const k of Object.keys(SECTIONS)) {
    all[k] = await getSection(k);
  }
  return NextResponse.json({ sections: all });
};

export const PUT = async (req) => {
  try {
    const { key, data } = await req.json();
    if (!(key in SECTIONS) || !Array.isArray(data)) {
      return NextResponse.json({ error: "key + array data required" }, { status: 400 });
    }
    await setSection(key, data);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Save failed" }, { status: 500 });
  }
};

export const DELETE = async (req) => {
  const { searchParams } = new URL(req.url);
  const key = searchParams.get("key");
  if (!key || !(key in SECTIONS)) {
    return NextResponse.json({ error: "Unknown section" }, { status: 400 });
  }
  await resetSection(key);
  return NextResponse.json({ ok: true });
};


