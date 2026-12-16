"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const accountCreated = searchParams.get("registered") === "1";

  async function submitLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { error?: string; redirectTo?: string };

      if (!response.ok) {
        setError(result.error ?? "Sign-in failed. Please try again.");
        return;
      }

      router.replace(result.redirectTo ?? "/dashboard");
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      className="registration-form"
      action="/api/login"
      method="post"
      onSubmit={submitLogin}
    >
      <label>
        Email address
        <input
          autoComplete="email"
          maxLength={254}
          name="email"
          placeholder="you@example.com"
          required
          type="email"
        />
      </label>

      <label>
        Password
        <input
          autoComplete="current-password"
          maxLength={128}
          name="password"
          placeholder="Your password"
          required
          type="password"
        />
      </label>

      <button className="button button-green registration-submit" disabled={isSubmitting}>
        {isSubmitting ? "Signing in…" : "Sign in"}
      </button>
      {accountCreated && (
        <p aria-live="polite" className="form-status form-status-success" role="status">
          Your account is ready. Sign in to continue.
        </p>
      )}
      <p aria-live="polite" className="form-status form-status-error" role="alert">
        {error}
      </p>
    </form>
  );
}
