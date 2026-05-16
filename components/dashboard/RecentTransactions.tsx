"use client";

import { ArrowLeftRight } from "lucide-react";
import Link from "next/link";
import { useTransactions } from "@/lib/hooks/useTransactions";
import { truncateAddress, explorerUrl } from "@/lib/utils/format";
import { timeAgo } from "@/lib/utils/time";
import Badge from "@/components/shared/Badge";

const TX_TYPE_VARIANT: Record<string, "success" | "danger" | "warning" | "info"> = {
  deploy: "info",
  buy: "success",
  sell: "danger",
  claim: "warning",
  bid: "info",
};

export default function RecentTransactions() {
  const { transactions, isLoading } = useTransactions();

  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div className="flex items-center gap-2">
          <ArrowLeftRight className="h-5 w-5 text-accent" />
          <h3 className="font-semibold text-foreground">Recent Transactions</h3>
        </div>
        <Link
          href="/transactions"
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
          : transactions.slice(0, 5).map((tx) => (
              <a
                key={tx.hash}
                href={explorerUrl(tx.hash, "tx")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-5 py-3 hover:bg-border/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Badge variant={TX_TYPE_VARIANT[tx.type]}>
                    {tx.type.toUpperCase()}
                  </Badge>
                  <div>
                    <span className="font-medium text-foreground">
                      {tx.tokenSymbol}
                    </span>
                    {tx.amount !== "0" && (
                      <span className="ml-2 text-xs text-muted">
                        {tx.amount} ETH
                      </span>
                    )}
                  </div>
                </div>
                <span className="text-xs text-muted">
                  {timeAgo(tx.timestamp)}
                </span>
              </a>
            ))}
      </div>
    </div>
  );
}
