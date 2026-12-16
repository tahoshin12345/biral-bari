import { Suspense } from "react";
import DashboardContent from "./dashboard-content";

export const metadata = {
  title: "Your dashboard | Biral Bari",
};

export default function DashboardPage() {
  return (
    <Suspense fallback={<main className="dashboard-page"><p className="dashboard-loading">Loading your dashboard…</p></main>}>
      <DashboardContent />
    </Suspense>
  );
}
