"use client";

import Link from "next/link";
import { Coins, ExternalLink } from "lucide-react";
import { useTokens } from "@/lib/hooks/useTokens";
import { truncateAddress, explorerUrl } from "@/lib/utils/format";
import { timeAgo } from "@/lib/utils/time";

export default function RecentTokens() {
  const { tokens, isLoading } = useTokens();

  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div className="flex items-center gap-2">
          <Coins className="h-5 w-5 text-accent" />
          <h3 className="font-semibold text-foreground">Recent Tokens</h3>
        </div>
        <Link
          href="/tokens"
          className="text-xs text-muted hover:text-accent transition-colors"
        >
          View all →
        </Link>
      </div>
      <div className="divide-y divide-border">
        {isLoading
          ? Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="px-5 py-3">
                <div className="skeleton mb-1 h-4 w-24" />
                <div className="skeleton h-3 w-40" />
              </div>
            ))
          : tokens.slice(0, 5).map((token) => (
              <Link
                key={token.address}
                href={`/tokens/${token.address}`}
                className="flex items-center justify-between px-5 py-3 hover:bg-border/50 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground">
                      {token.symbol}
                    </span>
                    <span className="text-xs text-muted">{token.name}</span>
                  </div>
                  <span className="font-mono text-xs text-muted">
                    {truncateAddress(token.address)}
                  </span>
                </div>
                <span className="text-xs text-muted">
                  {timeAgo(token.createdAt)}
                </span>
              </Link>
            ))}
      </div>
    </div>
  );
}
