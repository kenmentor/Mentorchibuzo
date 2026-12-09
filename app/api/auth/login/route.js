import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { signToken, verifyCredentials } from "../../../../lib/auth";
import { dbConnect } from "../../../../lib/db";
import { Admin } from "../../../../models/Admin";

export const login = async (req) => {
  try {
    const { email, password } = await req.json();
    const cleanEmail = String(email || "").trim().toLowerCase();
    const pw = String(password || "");
    let authed = false;

    // Primary: the password you set once and stored in Mongo.
    try {
      await dbConnect();
      const cred = await Admin.findOne({ key: "admin" }).lean();
      if (cred) {
        authed =
          cleanEmail === String(cred.email).toLowerCase() &&
          (await bcrypt.compare(pw, cred.passwordHash));
      } else {
        // No stored password yet: fall back to the env vars.
        authed = await verifyCredentials(cleanEmail, pw);
      }
    } catch {
      // DB unreachable: fall back to the env vars.
      authed = await verifyCredentials(cleanEmail, pw);
    }

    if (!authed) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }
    const res = NextResponse.json({ ok: true });
    const isProd = process.env.NODE_ENV === "production";
    res.cookies.set("mc_admin", signToken(cleanEmail), {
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
