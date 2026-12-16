"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type FormStatus = {
  message: string;
  kind: "error" | "";
};

export default function RegistrationForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<FormStatus>({ message: "", kind: "" });

  async function submitRegistration(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ message: "", kind: "" });

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { message?: string; error?: string };

      if (!response.ok) {
        setStatus({
          message: result.error ?? "Registration failed. Please try again.",
          kind: "error",
        });
        return;
      }

      router.replace("/login?registered=1");
    } catch {
      setStatus({
        message: "Could not reach the server. Check your connection and try again.",
        kind: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      className="registration-form"
      action="/api/register"
      method="post"
      onSubmit={submitRegistration}
    >
      <label>
        Full name
        <input
          autoComplete="name"
          maxLength={100}
          minLength={2}
          name="fullName"
          placeholder="Your name"
          required
        />
      </label>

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
          autoComplete="new-password"
          maxLength={128}
          minLength={12}
          name="password"
          placeholder="At least 12 characters"
          required
          type="password"
        />
        <span className="field-hint">Use at least 12 characters.</span>
      </label>

      <div className="registration-row">
        <label>
          I want to
          <select defaultValue="owner" name="role">
            <option value="owner">Find a cat sitter</option>
            <option value="sitter">Become a cat sitter</option>
          </select>
        </label>
        <label>
          Area
          <select defaultValue="Uttara" name="area">
            <option>Uttara</option>
            <option>Mirpur</option>
            <option>Dhanmondi</option>
            <option>Banani</option>
            <option>Bashundhara</option>
          </select>
        </label>
      </div>

      <label>
        Phone number <span className="optional-label">Optional</span>
        <input
          autoComplete="tel"
          maxLength={32}
          name="phone"
          placeholder="+880 1XXX-XXXXXX"
          type="tel"
        />
      </label>

      <button className="button button-green registration-submit" disabled={isSubmitting}>
        {isSubmitting ? "Creating account…" : "Create account"}
      </button>
      <p
        aria-live="polite"
        className={`form-status${status.kind ? ` form-status-${status.kind}` : ""}`}
        role={status.kind === "error" ? "alert" : "status"}
      >
        {status.message}
      </p>
    </form>
  );
}
