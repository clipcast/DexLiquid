"use client";

import { useParams } from "next/navigation";
import { Coins, ArrowLeft, ExternalLink, Droplets, Zap } from "lucide-react";
import Link from "next/link";
import { useTokens } from "@/lib/hooks/useTokens";
import AddressDisplay from "@/components/shared/AddressDisplay";
import Badge from "@/components/shared/Badge";
import Card from "@/components/ui/Card";
import { explorerUrl, formatNumber } from "@/lib/utils/format";
import { formatDate } from "@/lib/utils/time";

export default function TokenDetailPage() {
  const params = useParams();
  const address = params.address as string;
  const { tokens, isLoading } = useTokens();
  const token = tokens.find((t) => t.address === address);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="skeleton h-8 w-48" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="skeleton h-32 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (!token) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Coins className="mb-4 h-12 w-12 text-muted" />
        <h2 className="text-xl font-semibold text-foreground">Token Not Found</h2>
        <p className="text-sm text-muted">The token at {address} was not found.</p>
        <Link href="/tokens" className="mt-4 text-sm text-accent hover:underline">
          ← Back to Tokens
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          href="/tokens"
          className="rounded-lg border border-border p-2 text-muted hover:text-foreground transition-colors"
        >
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">{token.symbol}</h1>
          <p className="text-sm text-muted">{token.name}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card>
          <p className="mb-1 text-sm text-muted">Contract Address</p>
          <AddressDisplay address={token.address} chars={8} />
          <a
            href={explorerUrl(token.address)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-xs text-accent hover:underline"
          >
            View on BaseScan <ExternalLink size={12} />
          </a>
        </Card>

        <Card>
          <p className="mb-1 text-sm text-muted">Deployer</p>
          <AddressDisplay address={token.deployer} chars={6} />
          <p className="mt-2 text-xs text-muted">
            Created {formatDate(token.createdAt)}
          </p>
        </Card>

        <Card>
          <p className="mb-1 text-sm text-muted">Total Supply</p>
          <p className="text-xl font-bold text-foreground">
            {formatNumber(Number(token.supply), 0)}
          </p>
          <p className="mt-2 text-xs text-muted">100B fixed supply</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card>
          <div className="mb-3 flex items-center gap-2">
            <Droplets className="h-5 w-5 text-accent" />
            <h3 className="font-semibold text-foreground">Pool Info</h3>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-muted">Pool ID</span>
              <span className="font-mono text-sm text-foreground">{token.poolId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted">Fee</span>
              <span className="text-sm text-foreground">1% (buy/sell)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted">Tick Spacing</span>
              <span className="text-sm text-foreground">200</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted">Hook Type</span>
              <Badge variant={token.hook.includes("80E2") ? "info" : "default"}>
                {token.hook.includes("80E2") ? "Dynamic Fee" : "Static Fee"}
              </Badge>
            </div>
          </div>
        </Card>

        <Card>
          <div className="mb-3 flex items-center gap-2">
            <Zap className="h-5 w-5 text-amber-400" />
            <h3 className="font-semibold text-foreground">MEV Protection</h3>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-muted">Type</span>
              <span className="text-sm text-foreground">Sniper Auction V2</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted">Initial Fee</span>
              <span className="text-sm text-foreground">80%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted">Duration</span>
              <span className="text-sm text-foreground">~2 min</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted">Rounds</span>
              <span className="text-sm text-foreground">5</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
