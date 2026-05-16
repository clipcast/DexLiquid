export function truncateAddress(address: string, chars = 4): string {
  if (!address) return "";
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
}

export function formatNumber(num: number, decimals = 2): string {
  if (num >= 1e9) return `${(num / 1e9).toFixed(decimals)}B`;
  if (num >= 1e6) return `${(num / 1e6).toFixed(decimals)}M`;
  if (num >= 1e3) return `${(num / 1e3).toFixed(decimals)}K`;
  return num.toFixed(decimals);
}

export function formatETH(wei: bigint): string {
  const eth = Number(wei) / 1e18;
  if (eth >= 1e3) return `${(eth / 1e3).toFixed(2)}K ETH`;
  if (eth >= 1) return `${eth.toFixed(4)} ETH`;
  return `${(eth * 1e3).toFixed(2)} mETH`;
}

export function formatUSD(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatPercent(value: number): string {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}

export function formatFee(bps: number): string {
  return `${(bps / 100).toFixed(1)}%`;
}

export function explorerUrl(address: string, type: "address" | "tx" = "address"): string {
  return `https://basescan.org/${type}/${address}`;
}

export function classNames(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}
