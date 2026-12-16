import "server-only";

import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { getPostgresPool } from "@/lib/db";

export const sessionCookieName = "biralbari_session";
const sessionLifetimeMs = 7 * 24 * 60 * 60 * 1000;
const sessionTokenPattern = /^[A-Za-z0-9_-]{43}$/;

export type AuthenticatedUser = {
  id: string;
  fullName: string;
  email: string;
  role: "owner" | "sitter";
  area: string;
  phone: string | null;
  createdAt: Date;
};

type UserRow = {
  id: string;
  full_name: string;
  email: string;
  role: string;
  area: string;
  phone: string | null;
  created_at: Date;
};

function hashSessionToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function isSessionToken(token: string | undefined): token is string {
  return Boolean(token && sessionTokenPattern.test(token));
}

export async function createSession(userId: string) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + sessionLifetimeMs);
  const pool = getPostgresPool();

  await pool.query(
    `INSERT INTO sessions (token_hash, user_id, expires_at)
     VALUES ($1, $2, $3)`,
    [hashSessionToken(token), userId, expiresAt],
  );

  const cookieStore = await cookies();
  cookieStore.set(sessionCookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function getCurrentUser(): Promise<AuthenticatedUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(sessionCookieName)?.value;
  if (!isSessionToken(token)) return null;

  const result = await getPostgresPool().query<UserRow>(
    `SELECT users.id, users.full_name, users.email, users.role, users.area,
            users.phone, users.created_at
     FROM sessions
     JOIN users ON users.id = sessions.user_id
     WHERE sessions.token_hash = $1 AND sessions.expires_at > NOW()
     LIMIT 1`,
    [hashSessionToken(token)],
  );
  const user = result.rows[0];
  if (!user || (user.role !== "owner" && user.role !== "sitter")) return null;

  return {
    id: user.id,
    fullName: user.full_name,
    email: user.email,
    role: user.role,
    area: user.area,
    phone: user.phone,
    createdAt: user.created_at,
  };
}

export async function deleteCurrentSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(sessionCookieName)?.value;

  if (isSessionToken(token)) {
    await getPostgresPool().query("DELETE FROM sessions WHERE token_hash = $1", [
      hashSessionToken(token),
    ]);
  }

  cookieStore.delete(sessionCookieName);
}
