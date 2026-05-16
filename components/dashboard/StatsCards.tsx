"use client";

import { Coins, Droplets, DollarSign, Zap, Activity, ArrowLeftRight } from "lucide-react";
import { useDashboardStats } from "@/lib/hooks/useDashboardStats";
import { formatNumber, formatUSD } from "@/lib/utils/format";

const STAT_CONFIGS = [
  { key: "totalTokens", label: "Total Tokens", icon: Coins, format: (v: number) => formatNumber(v, 0), color: "text-accent" },
  { key: "totalPools", label: "Total Pools", icon: Droplets, format: (v: number) => formatNumber(v, 0), color: "text-positive" },
  { key: "totalTVL", label: "Total TVL", icon: DollarSign, format: (v: number) => formatUSD(v), color: "text-emerald-400" },
  { key: "activeAuctions", label: "Active Auctions", icon: Zap, format: (v: number) => v.toString(), color: "text-amber-400" },
  { key: "volume24h", label: "24h Volume", icon: Activity, format: (v: number) => formatUSD(v), color: "text-cyan-400" },
  { key: "totalTransactions", label: "Transactions", icon: ArrowLeftRight, format: (v: number) => formatNumber(v, 0), color: "text-purple-400" },
];

export default function StatsCards() {
  const { stats, isLoading } = useDashboardStats();

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {STAT_CONFIGS.map((config) => {
        const value = stats ? (stats as Record<string, number>)[config.key] : 0;
        return (
          <div
            key={config.key}
            className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-muted"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm text-muted">{config.label}</span>
              <config.icon className={`h-5 w-5 ${config.color}`} />
            </div>
            {isLoading ? (
              <div className="skeleton h-8 w-32" />
            ) : (
              <p className="text-2xl font-bold text-foreground">{config.format(value)}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
