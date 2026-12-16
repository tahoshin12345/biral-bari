"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [error, setError] = useState("");

  async function signOut() {
    setIsSigningOut(true);
    setError("");

    try {
      const response = await fetch("/api/logout", { method: "POST" });
      if (!response.ok) {
        setError("Could not sign out. Please try again.");
        setIsSigningOut(false);
        return;
      }

      router.replace("/login");
    } catch {
      setError("Could not reach the server. Please try again.");
      setIsSigningOut(false);
    }
  }

  return (
    <div className="dashboard-signout">
      <button className="dashboard-signout-button" disabled={isSigningOut} onClick={signOut}>
        {isSigningOut ? "Signing out…" : "Sign out"}
      </button>
      {error && <span className="dashboard-signout-error" role="alert">{error}</span>}
    </div>
  );
}
