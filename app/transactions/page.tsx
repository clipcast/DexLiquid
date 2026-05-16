"use client";

import { ArrowLeftRight, ExternalLink } from "lucide-react";
import { useTransactions } from "@/lib/hooks/useTransactions";
import Badge from "@/components/shared/Badge";
import AddressDisplay from "@/components/shared/AddressDisplay";
import { explorerUrl } from "@/lib/utils/format";
import { timeAgo, formatDate } from "@/lib/utils/time";

const TX_TYPE_VARIANT: Record<string, "success" | "danger" | "warning" | "info"> = {
  deploy: "info",
  buy: "success",
  sell: "danger",
  claim: "warning",
  bid: "info",
};

const TX_TYPE_LABEL: Record<string, string> = {
  deploy: "Token Deploy",
  buy: "Buy",
  sell: "Sell",
  claim: "Claim Fees",
  bid: "Auction Bid",
};

export default function TransactionsPage() {
  const { transactions, isLoading } = useTransactions();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Transactions</h1>
        <p className="text-sm text-muted">
          Live transaction feed from Liquid Protocol
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-card">
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                Type
              </th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                Token
              </th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                Amount
              </th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                From
              </th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                Hash
              </th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                Time
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {isLoading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i}>
                    <td className="px-5 py-4"><div className="skeleton h-4 w-20" /></td>
                    <td className="px-5 py-4"><div className="skeleton h-4 w-16" /></td>
                    <td className="px-5 py-4"><div className="skeleton h-4 w-20" /></td>
                    <td className="px-5 py-4"><div className="skeleton h-4 w-32" /></td>
                    <td className="px-5 py-4"><div className="skeleton h-4 w-32" /></td>
                    <td className="px-5 py-4"><div className="skeleton h-4 w-24" /></td>
                  </tr>
                ))
              : transactions.map((tx) => (
                  <tr
                    key={tx.hash}
                    className="hover:bg-border/50 transition-colors"
                  >
                    <td className="px-5 py-4">
                      <Badge variant={TX_TYPE_VARIANT[tx.type]}>
                        {TX_TYPE_LABEL[tx.type]}
                      </Badge>
                    </td>
                    <td className="px-5 py-4">
                      <span className="font-medium text-foreground">
                        {tx.tokenSymbol}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm text-foreground">
                      {tx.amount === "0" ? "—" : `${tx.amount} ETH`}
                    </td>
                    <td className="px-5 py-4">
                      <AddressDisplay address={tx.from} />
                    </td>
                    <td className="px-5 py-4">
                      <a
                        href={explorerUrl(tx.hash, "tx")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-sm text-accent hover:underline"
                      >
                        {tx.hash.slice(0, 10)}...
                        <ExternalLink size={12} />
                      </a>
                    </td>
                    <td className="px-5 py-4 text-sm text-muted" title={formatDate(tx.timestamp)}>
                      {timeAgo(tx.timestamp)}
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
