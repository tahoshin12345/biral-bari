import Link from "next/link";
import RegistrationForm from "./registration-form";

export const metadata = {
  title: "Create an account | Biral Bari",
  description: "Register as a cat owner or sitter with Biral Bari.",
};

export default function RegisterPage() {
  return (
    <main className="registration-page">
      <Link className="brand registration-brand" href="/">
        <span className="brand-icon" aria-hidden="true">🐱</span>
        <span>Biral <em>Bari</em></span>
      </Link>
      <section className="registration-card">
        <div className="registration-heading">
          <span className="registration-paw" aria-hidden="true">🐾</span>
          <h1>Join Biral Bari</h1>
          <p>Create an account to find loving care for your cat or become a sitter.</p>
        </div>
        <RegistrationForm />
        <p className="registration-back">
          Looking for sitters? <Link href="/#find-sitter">Explore Biral Bari</Link>
        </p>
        <p className="registration-back">
          Already have an account? <Link href="/login">Sign in</Link>
        </p>
      </section>
      <p className="registration-note">
        Your details are kept private and used only to set up your Biral Bari account.
      </p>
    </main>
  );
}
