import Link from "next/link";
import { Suspense } from "react";
import LoginForm from "./login-form";

export const metadata = {
  title: "Sign in | Biral Bari",
  description: "Sign in to your Biral Bari owner or sitter account.",
};

export default function LoginPage() {
  return (
    <main className="registration-page">
      <Link className="brand registration-brand" href="/">
        <span className="brand-icon" aria-hidden="true">🐱</span>
        <span>Biral <em>Bari</em></span>
      </Link>
      <section className="registration-card">
        <div className="registration-heading">
          <span className="registration-paw" aria-hidden="true">🐾</span>
          <h1>Welcome back</h1>
          <p>Sign in to continue to your owner or sitter dashboard.</p>
        </div>
        <Suspense fallback={<p className="form-status">Loading sign-in form…</p>}>
          <LoginForm />
        </Suspense>
        <p className="registration-back">
          New to Biral Bari? <Link href="/register">Create an account</Link>
        </p>
      </section>
    </main>
  );
}
