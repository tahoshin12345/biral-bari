import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import LogoutButton from "./logout-button";

export default async function DashboardContent() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const isOwner = user.role === "owner";
  const roleTitle = isOwner ? "Cat owner" : "Cat sitter";
  const memberSince = new Intl.DateTimeFormat("en-BD", {
    month: "long",
    year: "numeric",
  }).format(user.createdAt);

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <Link className="brand" href="/" aria-label="Biral Bari home">
          <span className="brand-icon" aria-hidden="true">🐱</span>
          <span>Biral <em>Bari</em></span>
        </Link>
        <nav className="dashboard-nav" aria-label="Dashboard navigation">
          <Link href="/">Explore Biral Bari</Link>
          <LogoutButton />
        </nav>
      </header>

      <div className="dashboard-main">
        <section className="dashboard-welcome">
          <div>
            <p className="dashboard-eyebrow">{roleTitle} dashboard</p>
            <h1>Welcome back, {user.fullName.split(/\s+/)[0]}!</h1>
            <p>
              {isOwner
                ? "Your account is ready to help you find trusted care for your cat."
                : "Manage your sitter account and keep your care details up to date."}
            </p>
          </div>
          <span className={`dashboard-role-badge dashboard-role-${user.role}`}>
            {isOwner ? "🐾 Owner account" : "🐱 Sitter account"}
          </span>
        </section>

        <section className="dashboard-stats" aria-label="Account overview">
          <article className="dashboard-stat">
            <span>Account type</span>
            <strong>{roleTitle}</strong>
          </article>
          <article className="dashboard-stat">
            <span>{isOwner ? "Preferred area" : "Service area"}</span>
            <strong>{user.area}</strong>
          </article>
          <article className="dashboard-stat">
            <span>Member since</span>
            <strong>{memberSince}</strong>
          </article>
        </section>

        <div className="dashboard-panels">
          <section className="dashboard-panel">
            <div className="dashboard-panel-heading">
              <div>
                <p className="dashboard-eyebrow">Your details</p>
                <h2>Account profile</h2>
              </div>
              <span className="dashboard-profile-icon" aria-hidden="true">👤</span>
            </div>
            <dl className="dashboard-profile-list">
              <div>
                <dt>Full name</dt>
                <dd>{user.fullName}</dd>
              </div>
              <div>
                <dt>Email address</dt>
                <dd>{user.email}</dd>
              </div>
              <div>
                <dt>Phone number</dt>
                <dd>{user.phone || "Not provided"}</dd>
              </div>
              <div>
                <dt>Area</dt>
                <dd>{user.area}</dd>
              </div>
            </dl>
          </section>

          <section className="dashboard-panel dashboard-action-panel">
            <p className="dashboard-eyebrow">{isOwner ? "Get started" : "Sitter account"}</p>
            <h2>{isOwner ? "Find a caring sitter" : "Your sitter profile"}</h2>
            <p>
              {isOwner
                ? "Browse cat sitters by area and learn about the care they offer."
                : "Your registered area and contact information are shown in your profile."}
            </p>
            <Link
              className="button button-green"
              href={isOwner ? "/#sitters" : "/#become-a-sitter"}
            >
              {isOwner ? "Browse sitters" : "Sitter information"}
            </Link>
          </section>
        </div>

        <section className="dashboard-notice">
          <span className="dashboard-notice-icon" aria-hidden="true">ℹ️</span>
          <div>
            <h2>Booking management</h2>
            <p>
              Booking requests and booking history are not available yet. Your account
              and role-specific dashboard are active.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
