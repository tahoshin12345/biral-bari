import { createSession } from "@/lib/auth";
import { getPostgresPool } from "@/lib/db";
import { verifyPassword } from "@/lib/password";

type LoginInput = {
  email: string;
  password: string;
};

type UserRow = {
  id: string;
  password_hash: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseLoginInput(value: unknown): LoginInput | null {
  if (!isRecord(value)) return null;

  const { email, password } = value;
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    email.trim().length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
    password.length < 1 ||
    password.length > 128
  ) {
    return null;
  }

  return { email: email.trim().toLowerCase(), password };
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 8_192) {
    return Response.json({ error: "Request is too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    const contentType = request.headers.get("content-type") ?? "";
    if (
      contentType.includes("application/x-www-form-urlencoded") ||
      contentType.includes("multipart/form-data")
    ) {
      body = Object.fromEntries((await request.formData()).entries());
    } else {
      body = await request.json();
    }
  } catch {
    return Response.json({ error: "Please submit valid sign-in details." }, { status: 400 });
  }

  const login = parseLoginInput(body);
  if (!login) {
    return Response.json({ error: "Enter a valid email and password." }, { status: 400 });
  }

  try {
    const result = await getPostgresPool().query<UserRow>(
      "SELECT id, password_hash FROM users WHERE email = $1 LIMIT 1",
      [login.email],
    );
    const user = result.rows[0];
    const passwordMatches = await verifyPassword(login.password, user?.password_hash ?? null);

    if (!user || !passwordMatches) {
      return Response.json(
        { error: "Email or password is incorrect." },
        { status: 401, headers: { "Cache-Control": "no-store" } },
      );
    }

    await createSession(user.id);
    if (request.headers.get("accept")?.includes("text/html")) {
      return Response.redirect(new URL("/dashboard", request.url), 303);
    }

    return Response.json(
      { message: "Signed in.", redirectTo: "/dashboard" },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    console.error("Sign-in request could not be completed.");
    return Response.json(
      { error: "Sign-in is temporarily unavailable. Please try again later." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
