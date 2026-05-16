"use client";

import { FileCode, ExternalLink, Copy, Check, Info } from "lucide-react";
import { useState } from "react";
import {
  CONTRACTS,
  CONTRACT_LABELS,
  CONTRACT_DESCRIPTIONS,
  CONTRACT_TYPES,
  PROTOCOL_PARAMS,
  CHAIN,
} from "@/lib/contracts/addresses";

function ContractCard({
  address,
  label,
  type,
  description,
}: {
  address: string;
  label: string;
  type: string;
  description: string;
}) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const typeVariant: Record<string, string> = {
    Core: "bg-accent/15 text-accent",
    Hook: "bg-purple-500/15 text-purple-400",
    Extension: "bg-positive/15 text-positive",
    "LP Locker": "bg-amber-500/15 text-amber-400",
    "MEV Protection": "bg-negative/15 text-negative",
    External: "bg-border text-muted",
  };

  return (
    <div className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-muted">
      <div className="mb-3 flex items-center justify-between">
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${typeVariant[type] || typeVariant.External}`}
        >
          {type}
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={copyToClipboard}
            className="rounded p-1.5 text-muted hover:bg-border hover:text-foreground transition-colors"
            title="Copy address"
          >
            {copied ? (
              <Check size={14} className="text-positive" />
            ) : (
              <Copy size={14} />
            )}
          </button>
          <a
            href={`${CHAIN.EXPLORER}/address/${address}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded p-1.5 text-muted hover:bg-border hover:text-accent transition-colors"
            title="View on BaseScan"
          >
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
      <h3 className="mb-1 font-semibold text-foreground font-mono text-sm">
        {label}
      </h3>
      <p className="mb-2 text-xs text-muted leading-relaxed">{description}</p>
      <p className="break-all font-mono text-xs text-muted/60">{address}</p>
    </div>
  );
}

function ParamCard({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="rounded-lg border border-border bg-background p-3">
      <p className="text-xs text-muted">{label}</p>
      <p className="text-lg font-bold text-foreground">{value}</p>
      <p className="text-xs text-muted/60">{note}</p>
    </div>
  );
}

export default function ContractsPage() {
  const contractEntries = Object.entries(CONTRACTS);

  const grouped = contractEntries.reduce(
    (acc, [key, address]) => {
      const type = CONTRACT_TYPES[address] || "Other";
      if (!acc[type]) acc[type] = [];
      acc[type].push({
        key,
        address,
        label: CONTRACT_LABELS[address] || key,
        description: CONTRACT_DESCRIPTIONS[address] || "",
      });
      return acc;
    },
    {} as Record<
      string,
      { key: string; address: string; label: string; description: string }[]
    >
  );

  const typeOrder = [
    "Core",
    "Hook",
    "LP Locker",
    "Extension",
    "MEV Protection",
    "External",
  ];

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
            <FileCode className="h-5 w-5 text-accent" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Contracts</h1>
            <p className="text-sm text-muted">
              Liquid Protocol smart contracts on {CHAIN.NAME} (Chain ID: {CHAIN.ID})
            </p>
          </div>
        </div>
      </div>

      {/* Protocol Parameters */}
      <div>
        <h2 className="mb-3 text-lg font-semibold text-foreground flex items-center gap-2">
          <Info size={18} className="text-accent" />
          Protocol Parameters
        </h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <ParamCard
            label="Token Supply"
            value="100B"
            note="Fixed supply per token (18 decimals)"
          />
          <ParamCard
            label="Protocol Fee"
            value="20%"
            note="Of LP fees (200,000 / 1,000,000)"
          />
          <ParamCard
            label="Max LP Fee"
            value="10%"
            note="Maximum fee cap (100,000 / 1,000,000)"
          />
          <ParamCard
            label="Max MEV Fee"
            value="80%"
            note="Sniper auction initial fee cap"
          />
          <ParamCard
            label="BPS Denominator"
            value="10,000"
            note="Basis points unit"
          />
          <ParamCard
            label="Max Extensions"
            value="10"
            note="Per token deployment"
          />
          <ParamCard
            label="Max Extension BPS"
            value="9,000"
            note="90% of supply cap"
          />
          <ParamCard
            label="Default Pair"
            value="WETH"
            note="0x4200...0006"
          />
        </div>
      </div>

      {/* Contracts by Type */}
      {typeOrder.map((type) => {
        const contracts = grouped[type];
        if (!contracts?.length) return null;
        return (
          <div key={type}>
            <h2 className="mb-3 text-lg font-semibold text-foreground">
              {type}
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {contracts.map(({ key, address, label, description }) => (
                <ContractCard
                  key={key}
                  address={address}
                  label={label}
                  type={type}
                  description={description}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
