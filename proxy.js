import { NextResponse } from "next/server";

const COOKIE = "mc_admin";
// Deployment trigger: no functional change (redeploy check).

const base64UrlToBytes = (str) => {
  let base64 = str.replace(/-/g, "+").replace(/_/g, "/");
  const pad = base64.length % 4;
  if (pad) base64 += "=".repeat(4 - pad);
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
};

const base64UrlToJson = (segment) => {
  const bytes = base64UrlToBytes(segment);
  const json = new TextDecoder().decode(bytes);
  return JSON.parse(json);
};

// Edge/Node-safe HS256 verification for tokens signed by lib/auth.js (jsonwebtoken).
// Avoids importing jsonwebtoken/bcrypt into the proxy bundle.
const verifyToken = async (token) => {
  const secret = process.env.JWT_SECRET;
  if (!token || !secret) return null;
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const [headerB64, payloadB64, sigB64] = parts;
    const key = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );
    const ok = await crypto.subtle.verify(
      "HMAC",
      key,
      base64UrlToBytes(sigB64),
      new TextEncoder().encode(`${headerB64}.${payloadB64}`)
    );
    if (!ok) return null;
    const payload = base64UrlToJson(payloadB64);
    if (payload.exp && Date.now() / 1000 > payload.exp) return null;
    return payload?.role === "admin" ? payload : null;
  } catch {
    return null;
  }
};

export async function proxy(req) {
  const { pathname } = req.nextUrl;
  if (pathname === "/admin/login" || pathname.startsWith("/api/auth")) {
    return NextResponse.next();
  }
  const token = req.cookies.get(COOKIE)?.value;
  if (!(await verifyToken(token))) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const url = req.nextUrl.clone();
    url.pathname = "/admin/login";
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/blog/new",
    "/blog/:path*/edit",
    "/api/posts/:path*",
    "/api/upload",
    "/api/stats/:path*",
  ],
};
