import { randomUUID } from "node:crypto";
import { getPostgresPool } from "@/lib/db";
import { hashPassword } from "@/lib/password";
const allowedAreas = new Set([
  "Uttara",
  "Mirpur",
  "Dhanmondi",
  "Banani",
  "Bashundhara",
]);
const allowedRoles = new Set(["owner", "sitter"]);

type RegistrationInput = {
  fullName: string;
  email: string;
  password: string;
  role: string;
  area: string;
  phone: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseRegistration(value: unknown): RegistrationInput | null {
  if (!isRecord(value)) return null;

  const { fullName, email, password, role, area, phone } = value;
  if (
    typeof fullName !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string" ||
    typeof role !== "string" ||
    typeof area !== "string" ||
    (phone !== undefined && typeof phone !== "string")
  ) {
    return null;
  }

  const normalized = {
    fullName: fullName.trim(),
    email: email.trim().toLowerCase(),
    password,
    role,
    area,
    phone: typeof phone === "string" ? phone.trim() : "",
  };

  if (
    normalized.fullName.length < 2 ||
    normalized.fullName.length > 100 ||
    normalized.email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized.email) ||
    normalized.password.length < 12 ||
    normalized.password.length > 128 ||
    !allowedRoles.has(normalized.role) ||
    !allowedAreas.has(normalized.area) ||
    normalized.phone.length > 32
  ) {
    return null;
  }

  return normalized;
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
    return Response.json({ error: "Please submit valid registration details." }, { status: 400 });
  }

  const registration = parseRegistration(body);
  if (!registration) {
    return Response.json(
      { error: "Check your details. Passwords must be 12–128 characters." },
      { status: 400 },
    );
  }

  const passwordHash = await hashPassword(registration.password);

  try {
    await getPostgresPool().query(
      `INSERT INTO users (id, full_name, email, password_hash, role, area, phone)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [
        randomUUID(),
        registration.fullName,
        registration.email,
        passwordHash,
        registration.role,
        registration.area,
        registration.phone || null,
      ],
    );
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "23505") {
      return Response.json(
        { error: "An account with this email already exists." },
        { status: 409 },
      );
    }

    console.error("Registration could not be saved to the database.");
    return Response.json(
      { error: "Registration is temporarily unavailable. Please try again later." },
      { status: 503 },
    );
  }

  if (request.headers.get("accept")?.includes("text/html")) {
    return Response.redirect(new URL("/login?registered=1", request.url), 303);
  }

  return Response.json({ message: "Your account has been created." }, { status: 201 });
}
