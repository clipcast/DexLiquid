import StatsCards from "@/components/dashboard/StatsCards";
import RecentTokens from "@/components/dashboard/RecentTokens";
import RecentTransactions from "@/components/dashboard/RecentTransactions";
import ActiveAuctions from "@/components/dashboard/ActiveAuctions";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted">
          Real-time overview of Liquid Protocol on Base
        </p>
      </div>

      <StatsCards />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RecentTokens />
        <RecentTransactions />
      </div>

      <ActiveAuctions />
    </div>
  );
}
