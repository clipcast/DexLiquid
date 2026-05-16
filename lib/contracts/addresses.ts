export const CONTRACTS = {
  // Core
  FACTORY: "0x04F1a284168743759BE6554f607a10CEBdB77760",
  FEE_LOCKER: "0xF7d3BE3FC0de76fA5550C29A8F6fa53667B876FF",
  ALLOWLIST: "0xb614167d79aDBaA9BA35d05fE1d5542d7316Ccaa",

  // Hooks
  HOOK_DYNAMIC_FEE: "0x80E2F7dC8C2C880BbC4BDF80A5Fb0eB8B1DB68CC",
  HOOK_STATIC_FEE: "0x9811f10Cd549c754Fa9E5785989c422A762c28cc",

  // LP Locker
  LP_LOCKER: "0x77247fCD1d5e34A3703AcA898A591Dc7422435f3",

  // Extensions
  EXTENSION_AIRDROP: "0x1423974d48f525462f1c087cBFdCC20BDBc33CdD",
  EXTENSION_VAULT: "0xdFCCC93257c20519A9005A2281CFBdF84836d50E",
  EXTENSION_DEVBUY_V4: "0x5934097864dC487D21A7B4e4EEe201A39ceF728D",
  EXTENSION_DEVBUY_V3: "0x376028cfb6b9A120E24Aa14c3FAc4205179c0025",
  EXTENSION_PRESALE_CREATOR: "0x3bca63EcB49d5f917092d10fA879Fdb422740163",
  EXTENSION_PRESALE_ALLOWLIST: "0xCBb4ccC4B94E23233c14759f4F9629F7dD01f10B",

  // MEV Protection
  MEV_AUCTION: "0x187e8627c02c58F31831953C1268e157d3BfCefd",
  MEV_DESCENDING: "0x8D6B080e48756A99F3893491D556B5d6907b6910",
  MEV_UTIL: "0x2B6cd5Be183c388Dd0074d53c52317df1414cd9f",

  // External
  POOL_MANAGER: "0x498581fF718922c3f8e6A244956aF099B2652b2b",
  WETH: "0x4200000000000000000000000000000000000006",
  UNIVERSAL_ROUTER: "0x6fF5693b99212Da76ad316178A184AB56D299b43",
  PERMIT2: "0x000000000022D473030F116dDEE9F6B43aC78BA3",
} as const;

export const CHAIN = {
  ID: 8453,
  NAME: "Base",
  EXPLORER: "https://basescan.org",
} as const;

export const CONTRACT_LABELS: Record<string, string> = {
  [CONTRACTS.FACTORY]: "Liquid (Factory)",
  [CONTRACTS.FEE_LOCKER]: "LiquidFeeLocker",
  [CONTRACTS.ALLOWLIST]: "LiquidPoolExtensionAllowlist",
  [CONTRACTS.HOOK_DYNAMIC_FEE]: "LiquidHookDynamicFeeV2",
  [CONTRACTS.HOOK_STATIC_FEE]: "LiquidHookStaticFeeV2",
  [CONTRACTS.LP_LOCKER]: "LiquidLpLockerFeeConversion",
  [CONTRACTS.EXTENSION_AIRDROP]: "LiquidAirdropV2",
  [CONTRACTS.EXTENSION_VAULT]: "LiquidVault",
  [CONTRACTS.EXTENSION_DEVBUY_V4]: "LiquidUniv4EthDevBuy",
  [CONTRACTS.EXTENSION_DEVBUY_V3]: "LiquidUniv3EthDevBuy",
  [CONTRACTS.EXTENSION_PRESALE_CREATOR]: "LiquidPresaleEthToCreator",
  [CONTRACTS.EXTENSION_PRESALE_ALLOWLIST]: "LiquidPresaleAllowlist",
  [CONTRACTS.MEV_AUCTION]: "LiquidSniperAuctionV2",
  [CONTRACTS.MEV_DESCENDING]: "LiquidMevDescendingFees",
  [CONTRACTS.MEV_UTIL]: "LiquidSniperUtilV2",
  [CONTRACTS.POOL_MANAGER]: "Uniswap V4 Pool Manager",
  [CONTRACTS.WETH]: "WETH",
  [CONTRACTS.UNIVERSAL_ROUTER]: "Universal Router",
  [CONTRACTS.PERMIT2]: "Permit2",
};

export const CONTRACT_DESCRIPTIONS: Record<string, string> = {
  [CONTRACTS.FACTORY]: "Main entry point that creates ERC-20 tokens, initializes Uniswap V4 pools, locks LP, and configures all modules in one transaction.",
  [CONTRACTS.FEE_LOCKER]: "Accumulates protocol fees from trading. Fee owners can check balances and claim.",
  [CONTRACTS.ALLOWLIST]: "Manages the allowlist for pool extensions usable during deployment.",
  [CONTRACTS.HOOK_DYNAMIC_FEE]: "Uniswap V4 hook with adaptive fees that adjust based on volatility.",
  [CONTRACTS.HOOK_STATIC_FEE]: "Uniswap V4 hook using a fixed fee rate.",
  [CONTRACTS.LP_LOCKER]: "Permanently holds the Uniswap V4 LP position; distributes trading fees to recipients via BPS splits.",
  [CONTRACTS.EXTENSION_AIRDROP]: "Merkle-tree based airdrop extension, configured at deploy time.",
  [CONTRACTS.EXTENSION_VAULT]: "Token lockup with linear vesting. Tokens lock until a configurable end time, then vest linearly.",
  [CONTRACTS.EXTENSION_DEVBUY_V4]: "Swaps ETH for tokens through the Uniswap V4 pool in the same tx as deployment.",
  [CONTRACTS.EXTENSION_DEVBUY_V3]: "Same dev-buy functionality routed through a Uniswap V3 pool.",
  [CONTRACTS.EXTENSION_PRESALE_CREATOR]: "Presale extension routing ETH to the token creator.",
  [CONTRACTS.EXTENSION_PRESALE_ALLOWLIST]: "Presale allowlist gating who can participate.",
  [CONTRACTS.MEV_AUCTION]: "Prices early trades via a descending fee auction to protect against sniping bots.",
  [CONTRACTS.MEV_DESCENDING]: "MEV mitigation using descending fee mechanics.",
  [CONTRACTS.MEV_UTIL]: "Utility contract supporting sniper protection logic.",
  [CONTRACTS.POOL_MANAGER]: "Core Uniswap V4 pool manager on Base.",
  [CONTRACTS.WETH]: "Canonical wrapped ETH on Base (default pairing token).",
  [CONTRACTS.UNIVERSAL_ROUTER]: "Uniswap Universal Router on Base.",
  [CONTRACTS.PERMIT2]: "Uniswap Permit2 for token approvals.",
};

export const CONTRACT_TYPES: Record<string, string> = {
  [CONTRACTS.FACTORY]: "Core",
  [CONTRACTS.FEE_LOCKER]: "Core",
  [CONTRACTS.ALLOWLIST]: "Core",
  [CONTRACTS.HOOK_DYNAMIC_FEE]: "Hook",
  [CONTRACTS.HOOK_STATIC_FEE]: "Hook",
  [CONTRACTS.LP_LOCKER]: "LP Locker",
  [CONTRACTS.EXTENSION_AIRDROP]: "Extension",
  [CONTRACTS.EXTENSION_VAULT]: "Extension",
  [CONTRACTS.EXTENSION_DEVBUY_V4]: "Extension",
  [CONTRACTS.EXTENSION_DEVBUY_V3]: "Extension",
  [CONTRACTS.EXTENSION_PRESALE_CREATOR]: "Extension",
  [CONTRACTS.EXTENSION_PRESALE_ALLOWLIST]: "Extension",
  [CONTRACTS.MEV_AUCTION]: "MEV Protection",
  [CONTRACTS.MEV_DESCENDING]: "MEV Protection",
  [CONTRACTS.MEV_UTIL]: "MEV Protection",
  [CONTRACTS.POOL_MANAGER]: "External",
  [CONTRACTS.WETH]: "External",
  [CONTRACTS.UNIVERSAL_ROUTER]: "External",
  [CONTRACTS.PERMIT2]: "External",
};

// Technical parameters from docs
export const PROTOCOL_PARAMS = {
  FEE_DENOMINATOR: 1000000,
  PROTOCOL_FEE: 200000, // 20% of LP fees
  MAX_LP_FEE: 100000, // 10% cap
  MAX_MEV_FEE: 800000, // 80% cap
  BPS_DENOMINATOR: 10000,
  TOKEN_SUPPLY: "100000000000", // 100 billion with 18 decimals
  MAX_EXTENSIONS: 10,
  MAX_EXTENSION_BPS: 9000, // 90% of supply cap
} as const;
