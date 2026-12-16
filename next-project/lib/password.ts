import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const scryptAsync = promisify(scrypt);
const passwordKeyLength = 64;
const dummySalt = Buffer.alloc(16);
const dummyKey = Buffer.alloc(passwordKeyLength);

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const derivedKey = (await scryptAsync(password, salt, passwordKeyLength)) as Buffer;
  return `scrypt$${salt.toString("base64url")}$${derivedKey.toString("base64url")}`;
}

export async function verifyPassword(password: string, storedHash: string | null) {
  const parts = storedHash?.split("$");
  const salt = parts?.[0] === "scrypt" ? Buffer.from(parts[1] ?? "", "base64url") : dummySalt;
  const expectedKey =
    parts?.[0] === "scrypt" ? Buffer.from(parts[2] ?? "", "base64url") : dummyKey;
  const validHash =
    parts?.length === 3 &&
    parts[0] === "scrypt" &&
    /^[A-Za-z0-9_-]+$/.test(parts[1]) &&
    /^[A-Za-z0-9_-]+$/.test(parts[2]) &&
    salt.length === 16 &&
    expectedKey.length === passwordKeyLength;
  const derivedKey = (await scryptAsync(
    password,
    validHash ? salt : dummySalt,
    passwordKeyLength,
  )) as Buffer;
  const matches = timingSafeEqual(derivedKey, validHash ? expectedKey : dummyKey);

  return Boolean(validHash && matches);
}
