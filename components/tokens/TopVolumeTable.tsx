"use client";

import Link from "next/link";
import { TrendingUp, TrendingDown, Coins, ExternalLink } from "lucide-react";
import { useTopVolume } from "@/lib/hooks/useTopVolume";
import AddressDisplay from "@/components/shared/AddressDisplay";
import { formatUSD, formatNumber, explorerUrl } from "@/lib/utils/format";
import type { TopVolumeToken } from "@/lib/liquid/data";

function PriceChange({ value }: { value: number }) {
  const isPositive = value >= 0;
  return (
    <span className={`inline-flex items-center gap-1 text-sm font-medium ${isPositive ? "text-positive" : "text-negative"}`}>
      {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
      {isPositive ? "+" : ""}{value.toFixed(1)}%
    </span>
  );
}

function RankBadge({ rank }: { rank: number }) {
  if (rank <= 3) {
    const colors = "bg-amber-500/20 text-amber-400 border-amber-500/30";
    return (
      <span className={`inline-flex h-7 w-7 items-center justify-center rounded-full border text-xs font-bold ${colors}`}>
        {rank}
      </span>
    );
  }
  return (
    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-border text-xs font-medium text-muted">
      {rank}
    </span>
  );
}

export default function TopVolumeTable() {
  const { tokens, isLoading } = useTopVolume();

  if (isLoading) {
    return (
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="p-5">
          <div className="skeleton h-8 w-48 mb-4" />
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="skeleton h-12 w-full mb-2" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-card">
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted w-12">
                #
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                Token
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted">
                Price
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted">
                24h %
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted">
                24h Volume
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted">
                TVL
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted">
                Txs
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                Address
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {tokens.map((token) => (
              <tr
                key={token.address}
                className="hover:bg-border/50 transition-colors"
              >
                <td className="px-4 py-3">
                  <RankBadge rank={token.rank} />
                </td>
                <td className="px-4 py-3">
                  <Link
                    href={`/tokens/${token.address}`}
                    className="flex items-center gap-3"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/10">
                      <Coins className="h-4 w-4 text-accent" />
                    </div>
                    <div>
                      <span className="font-semibold text-foreground">
                        {token.symbol}
                      </span>
                      <p className="text-xs text-muted">{token.name}</p>
                    </div>
                  </Link>
                </td>
                <td className="px-4 py-3 text-right">
                  <span className="font-mono text-sm text-foreground">
                    ${token.price < 0.01 ? token.price.toFixed(6) : token.price.toFixed(4)}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <PriceChange value={token.priceChange24h} />
                </td>
                <td className="px-4 py-3 text-right">
                  <span className="text-sm font-medium text-foreground">
                    {formatUSD(token.volume24h)}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <span className="text-sm text-foreground">
                    {formatUSD(token.tvl)}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <span className="text-sm text-muted">
                    {formatNumber(token.txCount24h, 0)}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <AddressDisplay address={token.address} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
