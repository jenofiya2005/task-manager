// Small helper functions for authentication.
// We use a JSON Web Token (JWT) stored in an httpOnly cookie.
// "httpOnly" means client-side JavaScript can't read it, which protects
// against some common attacks (like XSS stealing the login token).
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-me";
const COOKIE_NAME = "auth_token";

export function signToken(payload) {
  // Token is valid for 7 days
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (err) {
    return null;
  }
}

export function getTokenFromRequest(req) {
  // Next.js App Router API routes receive a standard Request object.
  // Cookies come through the "cookie" header as a single string like:
  // "auth_token=abc123; other=value"
  const cookieHeader = req.headers.get("cookie") || "";
  const match = cookieHeader
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${COOKIE_NAME}=`));

  if (!match) return null;
  return match.split("=")[1];
}

export function getUserFromRequest(req) {
  const token = getTokenFromRequest(req);
  if (!token) return null;
  return verifyToken(token); // returns { userId, email, name } or null
}

export const AUTH_COOKIE_NAME = COOKIE_NAME;
