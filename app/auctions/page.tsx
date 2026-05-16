"use client";

import { Zap, Clock, Users, TrendingUp } from "lucide-react";
import { useAuctions } from "@/lib/hooks/useAuctions";
import Badge from "@/components/shared/Badge";
import Card from "@/components/ui/Card";
import { formatDuration } from "@/lib/utils/time";

export default function AuctionsPage() {
  const { auctions, isLoading } = useAuctions();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">MEV Auctions</h1>
        <p className="text-sm text-muted">
          Sniper auction protection for Liquid Protocol token launches
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
              <Zap className="h-5 w-5 text-amber-400" />
            </div>
            <div>
              <p className="text-sm text-muted">Active Auctions</p>
              <p className="text-2xl font-bold text-foreground">
                {isLoading ? "..." : auctions.filter((a) => a.status === "active").length}
              </p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
              <Users className="h-5 w-5 text-accent" />
            </div>
            <div>
              <p className="text-sm text-muted">Total Participants</p>
              <p className="text-2xl font-bold text-foreground">
                {isLoading
                  ? "..."
                  : auctions.reduce((sum, a) => sum + a.participants, 0)}
              </p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-positive/10">
              <TrendingUp className="h-5 w-5 text-positive" />
            </div>
            <div>
              <p className="text-sm text-muted">Highest Bid</p>
              <p className="text-2xl font-bold text-foreground">
                {isLoading
                  ? "..."
                  : `${Math.max(...auctions.map((a) => parseFloat(a.highestBid)))} ETH`}
              </p>
            </div>
          </div>
        </Card>
      </div>

      <div className="space-y-4">
        {isLoading
          ? Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="skeleton h-40 rounded-xl" />
            ))
          : auctions.map((auction) => (
              <Card key={auction.poolId}>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="mb-2 flex items-center gap-3">
                      <h3 className="text-lg font-semibold text-foreground">
                        {auction.tokenSymbol}
                      </h3>
                      <Badge variant={auction.status === "active" ? "success" : "default"}>
                        {auction.status.toUpperCase()}
                      </Badge>
                      <Badge variant="warning">Round {auction.round}</Badge>
                    </div>
                    <p className="text-sm text-muted">
                      Pool: {auction.poolId}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 text-amber-400">
                    <Clock size={16} />
                    <span className="text-sm font-medium">
                      {formatDuration(auction.timeRemaining)}
                    </span>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-muted">Highest Bid</p>
                    <p className="text-lg font-bold text-foreground">
                      {auction.highestBid} ETH
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted">Participants</p>
                    <p className="text-lg font-bold text-foreground">
                      {auction.participants}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted">Current Round</p>
                    <p className="text-lg font-bold text-foreground">
                      {auction.round} / 5
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="mb-2 text-xs text-muted">Auction Progress</p>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-border">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-300 transition-all"
                      style={{ width: `${(auction.round / 5) * 100}%` }}
                    />
                  </div>
                </div>
              </Card>
            ))}
      </div>
    </div>
  );
}
