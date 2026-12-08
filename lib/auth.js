import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const COOKIE = "mc_admin";

export const signToken = (email) =>
  jwt.sign({ email, role: "admin" }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

export const verifyToken = (token) => {
  if (!token || !process.env.JWT_SECRET) return null;
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    return payload?.role === "admin" ? payload : null;
  } catch {
    return null;
  }
};

export const verifyCredentials = async (email, password) => {
  const wantEmail = (process.env.ADMIN_EMAIL || "").toLowerCase();
  const wantHash = process.env.ADMIN_PASSWORD_HASH || "";
  if (!wantEmail || !wantHash) return false;
  if (String(email).toLowerCase() !== wantEmail) return false;
  try {
    return await bcrypt.compare(String(password), wantHash);
  } catch {
    return false;
  }
};

export const authCookie = (token) =>
  `${COOKIE}=${token}; HttpOnly; Path=/; Max-Age=${60 * 60 * 24 * 7}; SameSite=Lax${
    process.env.NODE_ENV === "production" ? "; Secure" : ""
  }`;

export const clearCookie = () =>
  `${COOKIE}=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax`;

export const getAdminFromRequest = async (req) => {
  const token = req.cookies.get(COOKIE)?.value;
  return verifyToken(token);
};
