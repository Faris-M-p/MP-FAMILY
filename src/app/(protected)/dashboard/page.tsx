import { DashboardOverview } from "@/features/dashboard/dashboard-overview";

export default function DashboardPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-slate-500">Family analytics and activity snapshot from mock data.</p>
      </div>
      <DashboardOverview />
    </div>
  );
}
