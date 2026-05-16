// Mock data for development — simulates liquid-sdk responses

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

// Real tokens deployed through Liquid Protocol on Base
const MOCK_TOKENS: Token[] = [
  {
    address: "0x08f781ffe5cc69486495e44c4b6f2f8dcaab264a",
    name: "ARA ARA",
    symbol: "ARA",
    deployer: "0x872c561f699B42977c093F0eD8b4C9a431280c6c",
    poolId: "0xpool_ara",
    createdAt: "2026-05-16T06:30:00Z",
    hook: "0x80E2F7dC8C2C880BbC4BDF80A5Fb0eB8B1DB68CC",
    supply: "100000000000",
  },
  {
    address: "0x2d3c38e885bf60f85ed0af706da7e025ad1089ea",
    name: "Yes",
    symbol: "YES",
    deployer: "0x1234567890abcdef1234567890abcdef12345678",
    poolId: "0xpool_yes",
    createdAt: "2026-05-16T05:45:00Z",
    hook: "0x9811f10Cd549c754Fa9E5785989c422A762c28cc",
    supply: "100000000000",
  },
  {
    address: "0xc908b90017f8b0f8b159daa7d8bfb80de39c7ca9",
    name: "BROKY",
    symbol: "BROKY",
    deployer: "0xabcdef1234567890abcdef1234567890abcdef12",
    poolId: "0xpool_broky",
    createdAt: "2026-05-16T04:15:00Z",
    hook: "0x80E2F7dC8C2C880BbC4BDF80A5Fb0eB8B1DB68CC",
    supply: "100000000000",
  },
  {
    address: "0x7cc7882e920174a6203a8833de3cf027b5304294",
    name: "liquidszn",
    symbol: "LIQSZN",
    deployer: "0x9876543210fedcba9876543210fedcba98765432",
    poolId: "0xpool_liqszn",
    createdAt: "2026-05-16T03:00:00Z",
    hook: "0x80E2F7dC8C2C880BbC4BDF80A5Fb0eB8B1DB68CC",
    supply: "100000000000",
  },
  {
    address: "0xcf0ebf69b969aa8a44889932e32a152b753d2ca9",
    name: "CLANKER",
    symbol: "CLANKER",
    deployer: "0xfedcba0987654321fedcba0987654321fedcba09",
    poolId: "0xpool_clanker",
    createdAt: "2026-05-16T02:30:00Z",
    hook: "0x9811f10Cd549c754Fa9E5785989c422A762c28cc",
    supply: "100000000000",
  },
  {
    address: "0x33c991cdf0119e034fd5e31d79ddd8696b02fca9",
    name: "Grok",
    symbol: "GROK",
    deployer: "0x1111111111111111111111111111111111111111",
    poolId: "0xpool_grok",
    createdAt: "2026-05-16T01:00:00Z",
    hook: "0x80E2F7dC8C2C880BbC4BDF80A5Fb0eB8B1DB68CC",
    supply: "100000000000",
  },
  {
    address: "0x4123a8724b0897922e24a6b8b4ee821363179921",
    name: "LIQUIDAGENTIC",
    symbol: "LIQAGENT",
    deployer: "0x2222222222222222222222222222222222222222",
    poolId: "0xpool_liqagent",
    createdAt: "2026-05-15T23:30:00Z",
    hook: "0x80E2F7dC8C2C880BbC4BDF80A5Fb0eB8B1DB68CC",
    supply: "100000000000",
  },
  {
    address: "0xcb2059f55b4232d2baa67af0bc1e68546d265a35",
    name: "Well Said",
    symbol: "WSD",
    deployer: "0x3333333333333333333333333333333333333333",
    poolId: "0xpool_wsd",
    createdAt: "2026-05-15T22:00:00Z",
    hook: "0x9811f10Cd549c754Fa9E5785989c422A762c28cc",
    supply: "100000000000",
  },
  {
    address: "0xcde075e84ccb284c3afc7f807e36e74de513090f",
    name: "Qum Mushugi",
    symbol: "MUSHUGI",
    deployer: "0x4444444444444444444444444444444444444444",
    poolId: "0xpool_mushugi",
    createdAt: "2026-05-15T20:30:00Z",
    hook: "0x80E2F7dC8C2C880BbC4BDF80A5Fb0eB8B1DB68CC",
    supply: "100000000000",
  },
  {
    address: "0xbea4ed3c3d1eab84ab446f0a261361659700cf1b",
    name: "Page AI",
    symbol: "PAGEAI",
    deployer: "0x5555555555555555555555555555555555555555",
    poolId: "0xpool_pageai",
    createdAt: "2026-05-15T19:00:00Z",
    hook: "0x9811f10Cd549c754Fa9E5785989c422A762c28cc",
    supply: "100000000000",
  },
];

const MOCK_POOLS: Pool[] = [
  {
    poolId: "0xpool_ara",
    token0: "0x08f781ffe5cc69486495e44c4b6f2f8dcaab264a",
    token1: "0x4200000000000000000000000000000000000006",
    fee: 100,
    tvl: 1250000,
    volume24h: 892000,
    tickSpacing: 200,
    hookType: "dynamic",
    createdAt: "2026-05-16T06:30:00Z",
  },
  {
    poolId: "0xpool_yes",
    token0: "0x2d3c38e885bf60f85ed0af706da7e025ad1089ea",
    token1: "0x4200000000000000000000000000000000000006",
    fee: 100,
    tvl: 890000,
    volume24h: 654000,
    tickSpacing: 200,
    hookType: "static",
    createdAt: "2026-05-16T05:45:00Z",
  },
  {
    poolId: "0xpool_broky",
    token0: "0xc908b90017f8b0f8b159daa7d8bfb80de39c7ca9",
    token1: "0x4200000000000000000000000000000000000006",
    fee: 100,
    tvl: 2100000,
    volume24h: 543000,
    tickSpacing: 200,
    hookType: "dynamic",
    createdAt: "2026-05-16T04:15:00Z",
  },
  {
    poolId: "0xpool_liqszn",
    token0: "0x7cc7882e920174a6203a8833de3cf027b5304294",
    token1: "0x4200000000000000000000000000000000000006",
    fee: 100,
    tvl: 560000,
    volume24h: 432000,
    tickSpacing: 200,
    hookType: "dynamic",
    createdAt: "2026-05-16T03:00:00Z",
  },
  {
    poolId: "0xpool_clanker",
    token0: "0xcf0ebf69b969aa8a44889932e32a152b753d2ca9",
    token1: "0x4200000000000000000000000000000000000006",
    fee: 100,
    tvl: 3400000,
    volume24h: 389000,
    tickSpacing: 200,
    hookType: "static",
    createdAt: "2026-05-16T02:30:00Z",
  },
];

const MOCK_AUCTIONS: Auction[] = [
  {
    poolId: "0xpool_ara",
    tokenSymbol: "ARA",
    round: 3,
    highestBid: "0.05",
    timeRemaining: 12,
    status: "active",
    participants: 23,
  },
  {
    poolId: "0xpool_yes",
    tokenSymbol: "YES",
    round: 1,
    highestBid: "0.002",
    timeRemaining: 18,
    status: "active",
    participants: 15,
  },
  {
    poolId: "0xpool_clanker",
    tokenSymbol: "CLANKER",
    round: 5,
    highestBid: "0.012",
    timeRemaining: 3,
    status: "active",
    participants: 31,
  },
];

const MOCK_TRANSACTIONS: Transaction[] = [
  {
    hash: "0xabc123def4567890123456789012345678901234567890123456789012345678",
    type: "buy",
    tokenSymbol: "ARA",
    amount: "1.25",
    from: "0x872c561f699B42977c093F0eD8b4C9a431280c6c",
    timestamp: "2026-05-16T08:30:00Z",
    status: "success",
  },
  {
    hash: "0xdef4567890123456789012345678901234567890123456789012345678901234",
    type: "sell",
    tokenSymbol: "YES",
    amount: "0.89",
    from: "0x1234567890abcdef1234567890abcdef12345678",
    timestamp: "2026-05-16T08:28:00Z",
    status: "success",
  },
  {
    hash: "0x789012345678901234567890123456789012345678901234567890abcdef1234",
    type: "bid",
    tokenSymbol: "CLANKER",
    amount: "0.002",
    from: "0xabcdef1234567890abcdef1234567890abcdef12",
    timestamp: "2026-05-16T08:25:00Z",
    status: "success",
  },
  {
    hash: "0x012345678901234567890123456789012345678901234567890abcdef12345678",
    type: "buy",
    tokenSymbol: "GROK",
    amount: "2.34",
    from: "0x9876543210fedcba9876543210fedcba98765432",
    timestamp: "2026-05-16T08:22:00Z",
    status: "success",
  },
  {
    hash: "0x45678901234567890123456789012345678901234567890abcdef1234567890",
    type: "claim",
    tokenSymbol: "LIQSZN",
    amount: "0.045",
    from: "0xfedcba0987654321fedcba0987654321fedcba09",
    timestamp: "2026-05-16T08:18:00Z",
    status: "success",
  },
  {
    hash: "0x8901234567890123456789012345678901234567890abcdef12345678901234",
    type: "deploy",
    tokenSymbol: "BROKY",
    amount: "0",
    from: "0x1111111111111111111111111111111111111111",
    timestamp: "2026-05-16T08:15:00Z",
    status: "success",
  },
];

// Real tokens deployed through Liquid Protocol on Base
const MOCK_TOP_VOLUME: TopVolumeToken[] = [
  { rank: 1, address: "0x08f781ffe5cc69486495e44c4b6f2f8dcaab264a", name: "ARA ARA", symbol: "ARA", price: 0.0042, priceChange24h: 125.4, volume24h: 892000, tvl: 1250000, txCount24h: 3420 },
  { rank: 2, address: "0x2d3c38e885bf60f85ed0af706da7e025ad1089ea", name: "Yes", symbol: "YES", price: 0.00089, priceChange24h: 342.1, volume24h: 654000, tvl: 890000, txCount24h: 8920 },
  { rank: 3, address: "0xc908b90017f8b0f8b159daa7d8bfb80de39c7ca9", name: "BROKY", symbol: "BROKY", price: 0.0156, priceChange24h: 89.2, volume24h: 543000, tvl: 2100000, txCount24h: 2150 },
  { rank: 4, address: "0x7cc7882e920174a6203a8833de3cf027b5304294", name: "liquidszn", symbol: "LIQSZN", price: 0.0023, priceChange24h: -12.5, volume24h: 432000, tvl: 560000, txCount24h: 1890 },
  { rank: 5, address: "0xcf0ebf69b969aa8a44889932e32a152b753d2ca9", name: "CLANKER", symbol: "CLANKER", price: 0.0078, priceChange24h: 56.8, volume24h: 389000, tvl: 3400000, txCount24h: 1560 },
  { rank: 6, address: "0x33c991cdf0119e034fd5e31d79ddd8696b02fca9", name: "Grok", symbol: "GROK", price: 0.0234, priceChange24h: 34.2, volume24h: 312000, tvl: 2800000, txCount24h: 980 },
  { rank: 7, address: "0x4123a8724b0897922e24a6b8b4ee821363179921", name: "LIQUIDAGENTIC", symbol: "LIQAGENT", price: 0.00012, priceChange24h: 890.3, volume24h: 287000, tvl: 450000, txCount24h: 12400 },
  { rank: 8, address: "0xcb2059f55b4232d2baa67af0bc1e68546d265a35", name: "Well Said", symbol: "WSD", price: 0.0567, priceChange24h: 23.1, volume24h: 245000, tvl: 5600000, txCount24h: 780 },
  { rank: 9, address: "0xcde075e84ccb284c3afc7f807e36e74de513090f", name: "Qum Mushugi", symbol: "MUSHUGI", price: 0.0189, priceChange24h: -5.4, volume24h: 213000, tvl: 1800000, txCount24h: 650 },
  { rank: 10, address: "0xbea4ed3c3d1eab84ab446f0a261361659700cf1b", name: "Page AI", symbol: "PAGEAI", price: 0.0034, priceChange24h: 178.9, volume24h: 198000, tvl: 890000, txCount24h: 2340 },
  { rank: 11, address: "0xceaa961989d4eb87b3a2eac60da3bae1cafb4435", name: "nano", symbol: "NANO", price: 0.00045, priceChange24h: 67.2, volume24h: 176000, tvl: 340000, txCount24h: 4560 },
  { rank: 12, address: "0xd5ecc7150aa314be46ae6cf5217c1ae9bd310e61", name: "OpenSplit", symbol: "OPENSPLIT", price: 0.089, priceChange24h: 12.3, volume24h: 154000, tvl: 4200000, txCount24h: 430 },
  { rank: 13, address: "0x1a2b3c4d5e6f7890abcdef1234567890abcdef12", name: "Liquid Token", symbol: "LIQ", price: 0.0123, priceChange24h: -23.4, volume24h: 132000, tvl: 1200000, txCount24h: 890 },
  { rank: 14, address: "0x2b3c4d5e6f7890abcdef1234567890abcdef1234", name: "Base Builder", symbol: "BUILDER", price: 0.0056, priceChange24h: 45.6, volume24h: 118000, tvl: 670000, txCount24h: 1230 },
  { rank: 15, address: "0x3c4d5e6f7890abcdef1234567890abcdef123456", name: "DeFi Scout", symbol: "DSCOUT", price: 0.0345, priceChange24h: 8.9, volume24h: 105000, tvl: 3400000, txCount24h: 340 },
  { rank: 16, address: "0x4d5e6f7890abcdef1234567890abcdef12345678", name: "Pool Hunter", symbol: "PHUNT", price: 0.00078, priceChange24h: 156.7, volume24h: 94000, tvl: 230000, txCount24h: 3450 },
  { rank: 17, address: "0x5e6f7890abcdef1234567890abcdef1234567890", name: "MEV Sniper", symbol: "MSNIPE", price: 0.0091, priceChange24h: -15.2, volume24h: 87000, tvl: 890000, txCount24h: 560 },
  { rank: 18, address: "0x6f7890abcdef1234567890abcdef123456789012", name: "Hook Master", symbol: "HOOKM", price: 0.0023, priceChange24h: 234.5, volume24h: 76000, tvl: 450000, txCount24h: 2890 },
  { rank: 19, address: "0x7890abcdef1234567890abcdef12345678901234", name: "V4 Deployer", symbol: "V4DEP", price: 0.0178, priceChange24h: 45.3, volume24h: 65000, tvl: 1200000, txCount24h: 430 },
  { rank: 20, address: "0x890abcdef1234567890abcdef1234567890123456", name: "Auction Pro", symbol: "AUCT", price: 0.00034, priceChange24h: -8.9, volume24h: 54000, tvl: 180000, txCount24h: 1890 },
];

// Simulate async data fetching
function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getTokens(): Promise<Token[]> {
  await delay(300);
  return MOCK_TOKENS;
}

export async function getTokenInfo(address: string): Promise<Token | undefined> {
  await delay(200);
  return MOCK_TOKENS.find((t) => t.address === address);
}

export async function getPools(): Promise<Pool[]> {
  await delay(300);
  return MOCK_POOLS;
}

export async function getAuctions(): Promise<Auction[]> {
  await delay(200);
  return MOCK_AUCTIONS;
}

export async function getTransactions(): Promise<Transaction[]> {
  await delay(200);
  return MOCK_TRANSACTIONS;
}

export async function getDashboardStats() {
  await delay(250);
  return {
    totalTokens: 1247,
    totalPools: 892,
    totalTVL: 2450000,
    activeAuctions: 3,
    volume24h: 890000,
    totalTransactions: 45230,
  };
}

export async function getTopVolumeTokens(): Promise<TopVolumeToken[]> {
  await delay(300);
  return MOCK_TOP_VOLUME;
}
