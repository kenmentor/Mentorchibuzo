import { NextResponse } from "next/server";
import { getAdminFromRequest } from "../../../../lib/auth";

export const GET = async (req) => {
  const admin = await getAdminFromRequest(req);
  if (!admin) return NextResponse.json({ admin: false }, { status: 401 });
  return NextResponse.json({ admin: true, email: admin.email });
};

