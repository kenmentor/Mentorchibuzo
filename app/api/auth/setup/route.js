import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { dbConnect } from "../../../../lib/db";
import { Admin } from "../../../../models/Admin";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Public: tells the login page whether first-time setup is needed.
export const GET = async () => {
  try {
    await dbConnect();
    const cred = await Admin.findOne({ key: "admin" }).lean();
    return NextResponse.json({ needsSetup: !cred });
  } catch {
    // If the DB is unreachable we can't know — fall through to env login.
    return NextResponse.json({ needsSetup: false });
  }
};

// Public, but ONLY works when no admin exists yet. Afterwards it refuses.
export const POST = async (req) => {
  try {
    const { email, password } = await req.json();
    const cleanEmail = String(email || "").trim().toLowerCase();
    const pw = String(password || "");
    if (!EMAIL_RE.test(cleanEmail)) {
      return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
    }
    if (pw.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters." },
        { status: 400 }
      );
    }
    await dbConnect();
    const existing = await Admin.findOne({ key: "admin" });
    if (existing) {
      return NextResponse.json(
        { error: "Admin already set up. Use the login form." },
        { status: 403 }
      );
    }
    const passwordHash = await bcrypt.hash(pw, 10);
    await Admin.create({ key: "admin", email: cleanEmail, passwordHash });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Setup failed. Try again." }, { status: 500 });
  }
};
