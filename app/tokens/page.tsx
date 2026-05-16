"use client";

import Link from "next/link";
import { Coins, Search } from "lucide-react";
import { useState } from "react";
import { useTokens } from "@/lib/hooks/useTokens";
import AddressDisplay from "@/components/shared/AddressDisplay";
import Badge from "@/components/shared/Badge";
import { timeAgo } from "@/lib/utils/time";

export default function TokensPage() {
  const { tokens, isLoading } = useTokens();
  const [search, setSearch] = useState("");

  const filtered = tokens.filter(
    (t) =>
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.symbol.toLowerCase().includes(search.toLowerCase()) ||
      t.address.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Tokens</h1>
        <p className="text-sm text-muted">
          All tokens deployed via Liquid Protocol
        </p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          type="text"
          placeholder="Search by name, symbol, or address..."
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
                Token
              </th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                Address
              </th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                Deployer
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
                    <td className="px-5 py-4"><div className="skeleton h-4 w-20" /></td>
                    <td className="px-5 py-4"><div className="skeleton h-4 w-32" /></td>
                    <td className="px-5 py-4"><div className="skeleton h-4 w-32" /></td>
                    <td className="px-5 py-4"><div className="skeleton h-4 w-24" /></td>
                    <td className="px-5 py-4"><div className="skeleton h-4 w-24" /></td>
                  </tr>
                ))
              : filtered.map((token) => (
                  <tr
                    key={token.address}
                    className="hover:bg-border/50 transition-colors"
                  >
                    <td className="px-5 py-4">
                      <Link
                        href={`/tokens/${token.address}`}
                        className="flex items-center gap-2"
                      >
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10">
                          <Coins className="h-4 w-4 text-accent" />
                        </div>
                        <div>
                          <span className="font-medium text-foreground">
                            {token.symbol}
                          </span>
                          <p className="text-xs text-muted">{token.name}</p>
                        </div>
                      </Link>
                    </td>
                    <td className="px-5 py-4">
                      <AddressDisplay address={token.address} />
                    </td>
                    <td className="px-5 py-4">
                      <AddressDisplay address={token.deployer} />
                    </td>
                    <td className="px-5 py-4">
                      <Badge variant={token.hook.includes("80E2") ? "info" : "default"}>
                        {token.hook.includes("80E2") ? "Dynamic" : "Static"}
                      </Badge>
                    </td>
                    <td className="px-5 py-4 text-sm text-muted">
                      {timeAgo(token.createdAt)}
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
