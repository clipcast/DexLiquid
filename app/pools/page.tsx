"use client";

import { Droplets, Search } from "lucide-react";
import { useState } from "react";
import { usePools } from "@/lib/hooks/usePools";
import AddressDisplay from "@/components/shared/AddressDisplay";
import Badge from "@/components/shared/Badge";
import { formatUSD, formatNumber } from "@/lib/utils/format";
import { timeAgo } from "@/lib/utils/time";

export default function PoolsPage() {
  const { pools, isLoading } = usePools();
  const [search, setSearch] = useState("");

  const filtered = pools.filter(
    (p) =>
      p.poolId.toLowerCase().includes(search.toLowerCase()) ||
      p.token0.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Pools</h1>
        <p className="text-sm text-muted">
          Uniswap V4 liquidity pools created via Liquid Protocol
        </p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          type="text"
          placeholder="Search by pool ID or token address..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-border bg-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
        />
      </div>

      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-card">
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                Pool
              </th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                Fee
              </th>
              <th className="px-5 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted">
                TVL
              </th>
              <th className="px-5 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted">
                24h Volume
              </th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                Hook
              </th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                Created
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {isLoading
              ? Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td className="px-5 py-4"><div className="skeleton h-4 w-32" /></td>
                    <td className="px-5 py-4"><div className="skeleton h-4 w-16" /></td>
                    <td className="px-5 py-4"><div className="skeleton h-4 w-20 ml-auto" /></td>
                    <td className="px-5 py-4"><div className="skeleton h-4 w-20 ml-auto" /></td>
                    <td className="px-5 py-4"><div className="skeleton h-4 w-20" /></td>
                    <td className="px-5 py-4"><div className="skeleton h-4 w-24" /></td>
                  </tr>
                ))
              : filtered.map((pool) => (
                  <tr
                    key={pool.poolId}
                    className="hover:bg-border/50 transition-colors"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-positive/10">
                          <Droplets className="h-4 w-4 text-positive" />
                        </div>
                        <div>
                          <span className="font-mono text-sm text-foreground">
                            {pool.poolId}
                          </span>
                          <p className="text-xs text-muted">
                            Tick: {pool.tickSpacing}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-foreground">
                      {(pool.fee / 100).toFixed(1)}%
                    </td>
                    <td className="px-5 py-4 text-right text-sm font-medium text-foreground">
                      {formatUSD(pool.tvl)}
                    </td>
                    <td className="px-5 py-4 text-right text-sm text-foreground">
                      {formatUSD(pool.volume24h)}
                    </td>
                    <td className="px-5 py-4">
                      <Badge variant={pool.hookType === "dynamic" ? "info" : "default"}>
                        {pool.hookType === "dynamic" ? "Dynamic" : "Static"}
                      </Badge>
                    </td>
                    <td className="px-5 py-4 text-sm text-muted">
                      {timeAgo(pool.createdAt)}
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
