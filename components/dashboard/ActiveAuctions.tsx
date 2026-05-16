"use client";

import { Zap, Clock } from "lucide-react";
import Link from "next/link";
import { useAuctions } from "@/lib/hooks/useAuctions";
import Badge from "@/components/shared/Badge";
import { formatDuration } from "@/lib/utils/time";

export default function ActiveAuctions() {
  const { auctions, isLoading } = useAuctions();

  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-amber-400" />
          <h3 className="font-semibold text-foreground">Active Auctions</h3>
        </div>
        <Link
          href="/auctions"
          className="text-xs text-muted hover:text-accent transition-colors"
        >
          View all →
        </Link>
      </div>
      <div className="divide-y divide-border">
        {isLoading
          ? Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="px-5 py-3">
                <div className="skeleton mb-1 h-4 w-24" />
                <div className="skeleton h-3 w-40" />
              </div>
            ))
          : auctions.map((auction) => (
              <Link
                key={auction.poolId}
                href="/auctions"
                className="flex items-center justify-between px-5 py-3 hover:bg-border/50 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground">
                      {auction.tokenSymbol}
                    </span>
                    <Badge variant="warning">Round {auction.round}</Badge>
                  </div>
                  <span className="text-xs text-muted">
                    {auction.participants} participants · {auction.highestBid} ETH
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-amber-400">
                  <Clock size={14} />
                  <span className="text-xs font-medium">
                    {formatDuration(auction.timeRemaining)}
                  </span>
                </div>
              </Link>
            ))}
      </div>
    </div>
  );
}
