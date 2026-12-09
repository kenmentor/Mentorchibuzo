import { NextResponse } from "next/server";
import { dbConnect } from "../../../lib/db";
import { Message } from "../../../models/Message";
import { getAdminFromRequest } from "../../../lib/auth";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const POST = async (req) => {
  try {
    const body = await req.json();
    // Honeypot: bots fill it, humans never see it.
    if (body.company) return NextResponse.json({ ok: true });
    const name = String(body.name || "").trim().slice(0, 100);
    const email = String(body.email || "").trim().slice(0, 160);
    const message = String(body.message || "").trim().slice(0, 5000);
    if (!name || !EMAIL_RE.test(email) || !message) {
      return NextResponse.json({ error: "Please fill every field correctly." }, { status: 400 });
    }
    await dbConnect();
    await Message.create({ name, email, message });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Could not send. Try email instead." }, { status: 500 });
  }
};

export const GET = async (req) => {
  const admin = await getAdminFromRequest(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    await dbConnect();
    const messages = await Message.find({}).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ messages });
  } catch {
    return NextResponse.json({ error: "Load failed" }, { status: 500 });
  }
};
