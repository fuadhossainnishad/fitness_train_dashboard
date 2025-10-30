import React from "react";
import ActiveCard from "./_components/ActiveCard";
import UserChart from "./_components/UserChart";
import RecentUsers from "./_components/RecentUsers";

export default function DashboardPage() {
  return (
    <main className="w-full space-y-6">
      <ActiveCard />
      <UserChart />
      <RecentUsers />
    </main>
  );
}
