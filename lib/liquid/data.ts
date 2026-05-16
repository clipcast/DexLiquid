// Real on-chain data via liquid-sdk — replaces mock-data.ts for most functions

import { type Address, type Hex, formatEther } from "viem";
import { sdk } from "./sdk-client";
import type { TokenCreatedEvent } from "liquid-sdk";

// ─── Interfaces (same shapes as mock-data for hook compatibility) ───

export interface Token {
  address: string;
  name: string;
  symbol: string;
  deployer: string;
  poolId: string;
  createdAt: string;
  hook: string;
  supply: string;
}

export interface Pool {
  poolId: string;
  token0: string;
  token1: string;
  fee: number;
  tvl: number;
  volume24h: number;
  tickSpacing: number;
  hookType: "dynamic" | "static";
  createdAt: string;
}

export interface Auction {
  poolId: string;
  tokenSymbol: string;
  round: number;
  highestBid: string;
  timeRemaining: number;
  status: "active" | "completed" | "pending";
  participants: number;
}

export interface TopVolumeToken {
  rank: number;
  address: string;
  name: string;
  symbol: string;
  price: number;
  priceChange24h: number;
  volume24h: number;
  tvl: number;
  txCount24h: number;
}

export interface Transaction {
  hash: string;
  type: "deploy" | "buy" | "sell" | "claim" | "bid";
  tokenSymbol: string;
  amount: string;
  from: string;
  timestamp: string;
  status: "success" | "pending";
}

// ─── Constants ───

const HOOK_DYNAMIC = "0x80E2F7dC8C2C880BbC4BDF80A5Fb0eB8B1DB68CC".toLowerCase();
const HOOK_STATIC = "0x9811f10Cd549c754Fa9E5785989c422A762c28cc".toLowerCase();

// ─── Helpers ───

function mapEventToToken(event: TokenCreatedEvent): Token {
  return {
    address: event.tokenAddress,
    name: event.tokenName,
    symbol: event.tokenSymbol,
    deployer: event.msgSender,
    poolId: event.poolId,
    createdAt: event.blockNumber ? "" : "", // block timestamp not available from events alone
    hook: event.poolHook,
    supply: "100000000000000000000000000000", // 100B * 10^18
  };
}

function hookType(hook: Address): "dynamic" | "static" {
  return hook.toLowerCase() === HOOK_DYNAMIC ? "dynamic" : "static";
}

// ─── Token Discovery (paginated for public RPC 10k block limit) ───

const FACTORY_DEPLOY_BLOCK = BigInt(43300000);
const BLOCK_CHUNK = BigInt(9999); // public RPC limit

let cachedTokens: TokenCreatedEvent[] | null = null;
let cacheTimestamp = 0;
let lastScannedBlock = FACTORY_DEPLOY_BLOCK;
const CACHE_TTL = 60_000; // 60s

async function fetchAllTokenEvents(): Promise<TokenCreatedEvent[]> {
  const allTokens: TokenCreatedEvent[] = [];
  let fromBlock = FACTORY_DEPLOY_BLOCK;

  // Get current block
  const { publicClient } = await import("@/lib/contracts/rpc");
  const latestBlock = await publicClient.getBlockNumber();

  // Scan in chunks
  while (fromBlock <= latestBlock) {
    const toBlock = fromBlock + BLOCK_CHUNK > latestBlock ? latestBlock : fromBlock + BLOCK_CHUNK;
    try {
      const chunk = await sdk.getTokens({ fromBlock, toBlock });
      allTokens.push(...chunk);
    } catch {
      // Skip failed chunks
    }
    fromBlock = toBlock + BigInt(1);
  }

  lastScannedBlock = latestBlock;
  return allTokens;
}

async function fetchNewTokenEvents(fromBlock: bigint): Promise<TokenCreatedEvent[]> {
  const { publicClient } = await import("@/lib/contracts/rpc");
  const latestBlock = await publicClient.getBlockNumber();
  const newTokens: TokenCreatedEvent[] = [];
  let cursor = fromBlock;

  while (cursor <= latestBlock) {
    const toBlock = cursor + BLOCK_CHUNK > latestBlock ? latestBlock : cursor + BLOCK_CHUNK;
    try {
      const chunk = await sdk.getTokens({ fromBlock: cursor, toBlock });
      newTokens.push(...chunk);
    } catch {
      // Skip failed chunks
    }
    cursor = toBlock + BigInt(1);
  }

  lastScannedBlock = latestBlock;
  return newTokens;
}

async function getCachedTokenEvents(): Promise<TokenCreatedEvent[]> {
  const now = Date.now();
  if (cachedTokens && now - cacheTimestamp < CACHE_TTL) {
    return cachedTokens;
  }

  if (cachedTokens) {
    // Incremental: only fetch new blocks since last scan
    const newTokens = await fetchNewTokenEvents(lastScannedBlock + BigInt(1));
    if (newTokens.length > 0) {
      cachedTokens = [...cachedTokens, ...newTokens];
    }
  } else {
    // First load: fetch all tokens (takes ~5min first time, then cached)
    cachedTokens = await fetchAllTokenEvents();
  }

  cacheTimestamp = now;
  return cachedTokens;
}

export async function getTokens(): Promise<Token[]> {
  const events = await getCachedTokenEvents();
  return events.map(mapEventToToken);
}

export async function getTokenInfo(address: string): Promise<Token | undefined> {
  const event = await sdk.getTokenEvent(address as Address);
  if (!event) return undefined;
  return mapEventToToken(event);
}

// ─── Pools ───

export async function getPools(): Promise<Pool[]> {
  const events = await getCachedTokenEvents();

  const results = await Promise.allSettled(
    events.map(async (event) => {
      const [config, feeState, timestamp] = await Promise.all([
        sdk.getPoolConfig(event.poolId as Hex, event.poolHook as Address),
        sdk.getPoolFeeState(event.poolId as Hex, event.poolHook as Address),
        sdk.getPoolCreationTimestamp(event.poolId as Hex, event.poolHook as Address).catch(() => BigInt(0)),
      ]);

      const isToken0 = await sdk.isLiquidToken0(event.poolId as Hex, event.poolHook as Address).catch(() => true);

      return {
        poolId: event.poolId,
        token0: isToken0 ? event.tokenAddress : "0x4200000000000000000000000000000000000006",
        token1: isToken0 ? "0x4200000000000000000000000000000000000006" : event.tokenAddress,
        fee: config.baseFee,
        tvl: 0, // Requires indexer — not available from SDK
        volume24h: 0, // Requires indexer — not available from SDK
        tickSpacing: 200,
        hookType: hookType(event.poolHook as Address),
        createdAt: timestamp > BigInt(0) ? new Date(Number(timestamp) * 1000).toISOString() : "",
      } as Pool;
    })
  );

  return results
    .filter((r) => r.status === "fulfilled")
    .map((r) => (r as PromiseFulfilledResult<Pool>).value);
}

// ─── Auctions ───

export async function getAuctions(): Promise<Auction[]> {
  const events = await getCachedTokenEvents();

  const results = await Promise.allSettled(
    events.map(async (event) => {
      const [state, feeConfig, maxRounds] = await Promise.all([
        sdk.getAuctionState(event.poolId as Hex),
        sdk.getAuctionFeeConfig(event.poolId as Hex),
        sdk.getAuctionMaxRounds(),
      ]);

      const isActive = state.round > BigInt(0) && state.round <= maxRounds;
      const isCompleted = state.round > maxRounds;

      return {
        poolId: event.poolId,
        tokenSymbol: event.tokenSymbol,
        round: Number(state.round),
        highestBid: formatEther(state.gasPeg),
        timeRemaining: Number(feeConfig.secondsToDecay),
        status: isActive ? "active" : isCompleted ? "completed" : "pending",
        participants: 0, // Not available from on-chain state
      } as Auction;
    })
  );

  return results
    .filter((r) => r.status === "fulfilled")
    .map((r) => (r as PromiseFulfilledResult<Auction>).value);
}

// ─── Transactions (kept as mock — SDK has no tx history method) ───

const MOCK_TRANSACTIONS: Transaction[] = [
  {
    hash: "0xabc123def4567890000000000000000000000000000000000000000000000001",
    type: "buy",
    tokenSymbol: "ARA",
    amount: "0.05",
    from: "0x872c561f699B42977c093F0eD8b4C9a431280c6c",
    timestamp: new Date(Date.now() - 120000).toISOString(),
    status: "success",
  },
  {
    hash: "0xabc123def4567890000000000000000000000000000000000000000000000002",
    type: "sell",
    tokenSymbol: "YES",
    amount: "1200000",
    from: "0x1234567890abcdef1234567890abcdef12345678",
    timestamp: new Date(Date.now() - 300000).toISOString(),
    status: "success",
  },
  {
    hash: "0xabc123def4567890000000000000000000000000000000000000000000000003",
    type: "bid",
    tokenSymbol: "BROKY",
    amount: "0.002",
    from: "0xabcdef1234567890abcdef1234567890abcdef12",
    timestamp: new Date(Date.now() - 45000).toISOString(),
    status: "pending",
  },
  {
    hash: "0xabc123def4567890000000000000000000000000000000000000000000000004",
    type: "buy",
    tokenSymbol: "LIQSZN",
    amount: "0.1",
    from: "0xdead00000000000000000000000000000000dead",
    timestamp: new Date(Date.now() - 600000).toISOString(),
    status: "success",
  },
  {
    hash: "0xabc123def4567890000000000000000000000000000000000000000000000005",
    type: "claim",
    tokenSymbol: "ARA",
    amount: "0.003",
    from: "0x872c561f699B42977c093F0eD8b4C9a431280c6c",
    timestamp: new Date(Date.now() - 900000).toISOString(),
    status: "success",
  },
  {
    hash: "0xabc123def4567890000000000000000000000000000000000000000000000006",
    type: "deploy",
    tokenSymbol: "GROK",
    amount: "0",
    from: "0x9876543210fedcba9876543210fedcba98765432",
    timestamp: new Date(Date.now() - 1800000).toISOString(),
    status: "success",
  },
];

export async function getTransactions(): Promise<Transaction[]> {
  return MOCK_TRANSACTIONS;
}

// ─── Dashboard Stats ───

export async function getDashboardStats() {
  const events = await getCachedTokenEvents();
  const auctions = await getAuctions();
  const addresses = events.map((e) => e.tokenAddress);
  const prices = await fetchDexScreenerPrices(addresses);

  const activeAuctions = auctions.filter((a) => a.status === "active").length;

  let totalTVL = 0;
  let volume24h = 0;
  let totalTxns = 0;

  for (const pair of prices.values()) {
    totalTVL += pair.liquidity?.usd ?? 0;
    volume24h += pair.volume?.h24 ?? 0;
    totalTxns += (pair.txns?.h24?.buys ?? 0) + (pair.txns?.h24?.sells ?? 0);
  }

  return {
    totalTokens: events.length,
    totalPools: events.length,
    totalTVL,
    activeAuctions,
    volume24h,
    totalTransactions: totalTxns,
  };
}

// ─── DexScreener Price Data ───

interface DexScreenerPair {
  chainId: string;
  pairAddress: string;
  baseToken: { address: string; name: string; symbol: string };
  priceUsd: string;
  priceChange: { h24: number };
  volume: { h24: number };
  liquidity: { usd: number };
  marketCap: number;
  fdv: number;
  txns: { h24: { buys: number; sells: number } };
}

let priceCache: Map<string, DexScreenerPair> = new Map();
let priceCacheTimestamp = 0;
const PRICE_CACHE_TTL = 30_000;

async function fetchDexScreenerPrices(tokenAddresses: string[]): Promise<Map<string, DexScreenerPair>> {
  const now = Date.now();
  if (priceCache.size > 0 && now - priceCacheTimestamp < PRICE_CACHE_TTL) {
    return priceCache;
  }

  const map = new Map<string, DexScreenerPair>();

  // DexScreener allows up to 30 addresses per call
  const chunks: string[][] = [];
  for (let i = 0; i < tokenAddresses.length; i += 30) {
    chunks.push(tokenAddresses.slice(i, i + 30));
  }

  for (const chunk of chunks) {
    try {
      const addresses = chunk.join(",");
      const res = await fetch(`https://api.dexscreener.com/tokens/v1/base/${addresses}`);
      if (res.ok) {
        const pairs: DexScreenerPair[] = await res.json();
        for (const pair of pairs) {
          const key = pair.baseToken.address.toLowerCase();
          // Keep the pair with highest liquidity
          const existing = map.get(key);
          if (!existing || (pair.liquidity?.usd ?? 0) > (existing.liquidity?.usd ?? 0)) {
            map.set(key, pair);
          }
        }
      }
    } catch {
      // Skip failed chunks
    }
  }

  priceCache = map;
  priceCacheTimestamp = now;
  return map;
}

export async function getTopVolumeTokens(): Promise<TopVolumeToken[]> {
  const events = await getCachedTokenEvents();
  const addresses = events.map((e) => e.tokenAddress);
  const prices = await fetchDexScreenerPrices(addresses);

  const tokensWithVolume: TopVolumeToken[] = events
    .map((event) => {
      const pair = prices.get(event.tokenAddress.toLowerCase());
      return {
        rank: 0,
        address: event.tokenAddress,
        name: event.tokenName,
        symbol: event.tokenSymbol,
        price: pair ? parseFloat(pair.priceUsd) : 0,
        priceChange24h: pair?.priceChange?.h24 ?? 0,
        volume24h: pair?.volume?.h24 ?? 0,
        tvl: pair?.liquidity?.usd ?? 0,
        txCount24h: pair ? (pair.txns?.h24?.buys ?? 0) + (pair.txns?.h24?.sells ?? 0) : 0,
      };
    })
    .filter((t) => t.volume24h > 0)
    .sort((a, b) => b.volume24h - a.volume24h)
    .map((t, i) => ({ ...t, rank: i + 1 }));

  return tokensWithVolume;
}
