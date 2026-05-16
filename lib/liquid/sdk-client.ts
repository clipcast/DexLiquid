import { LiquidSDK } from "liquid-sdk";
import { publicClient } from "@/lib/contracts/rpc";

export const sdk = new LiquidSDK({ publicClient });
