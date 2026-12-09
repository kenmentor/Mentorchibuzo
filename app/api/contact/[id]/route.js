import { NextResponse } from "next/server";
import { dbConnect } from "../../../../lib/db";
import { Message } from "../../../../models/Message";
import { getAdminFromRequest } from "../../../../lib/auth";

const needAdmin = async (req) => {
  const admin = await getAdminFromRequest(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return null;
};

export const PATCH = async (req, { params }) => {
  const denied = await needAdmin(req);
  if (denied) return denied;
  try {
    await dbConnect();
    const { id } = await params;
    const { read } = await req.json();
    await Message.findByIdAndUpdate(id, { read: !!read });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
};

export const DELETE = async (req, { params }) => {
  const denied = await needAdmin(req);
  if (denied) return denied;
  try {
    await dbConnect();
    const { id } = await params;
    await Message.findByIdAndDelete(id);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
};
