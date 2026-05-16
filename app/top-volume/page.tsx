import { TrendingUp } from "lucide-react";
import TopVolumeTable from "@/components/tokens/TopVolumeTable";

export default function TopVolumePage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
            <TrendingUp className="h-5 w-5 text-accent" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Top Volume</h1>
            <p className="text-sm text-muted">
              Top 20 tokens by 24h trading volume on Liquid Protocol
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs text-muted">Total 24h Volume</p>
          <p className="text-xl font-bold text-foreground">$5.43M</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs text-muted">Avg Price Change</p>
          <p className="text-xl font-bold text-positive">+89.2%</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs text-muted">Total Transactions</p>
          <p className="text-xl font-bold text-foreground">46,120</p>
        </div>
      </div>

      <TopVolumeTable />
    </div>
  );
}
