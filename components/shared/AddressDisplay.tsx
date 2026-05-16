"use client";

import { Copy, ExternalLink } from "lucide-react";
import { truncateAddress, explorerUrl } from "@/lib/utils/format";

interface AddressDisplayProps {
  address: string;
  chars?: number;
  showCopy?: boolean;
  showExplorer?: boolean;
}

export default function AddressDisplay({
  address,
  chars = 4,
  showCopy = true,
  showExplorer = true,
}: AddressDisplayProps) {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(address);
  };

  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-sm">
      <span className="text-foreground">{truncateAddress(address, chars)}</span>
      {showCopy && (
        <button
          onClick={copyToClipboard}
          className="rounded p-0.5 text-muted hover:bg-border hover:text-foreground transition-colors"
          title="Copy address"
        >
          <Copy size={12} />
        </button>
      )}
      {showExplorer && (
        <a
          href={explorerUrl(address)}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded p-0.5 text-muted hover:bg-border hover:text-accent transition-colors"
          title="View on BaseScan"
        >
          <ExternalLink size={12} />
        </a>
      )}
    </span>
  );
}
