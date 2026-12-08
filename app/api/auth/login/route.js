import { NextResponse } from "next/server";
import { signToken, verifyCredentials } from "../../../../lib/auth";

export const login = async (req) => {
  try {
    const { email, password } = await req.json();
    if (!(await verifyCredentials(email, password))) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }
    const res = NextResponse.json({ ok: true });
    const isProd = process.env.NODE_ENV === "production";
    res.cookies.set("mc_admin", signToken(email), {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
      sameSite: "lax",
      ...(isProd ? { secure: true } : {}),
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Login failed" }, { status: 400 });
  }
};

export const POST = login;

