"use client";

import useSWR from "swr";
import { getAuctions, type Auction } from "@/lib/liquid/data";

export function useAuctions() {
  const { data, error, isLoading, mutate } = useSWR<Auction[]>(
    "auctions",
    getAuctions,
    { refreshInterval: 5000 }
  );

  return {
    auctions: data ?? [],
    isLoading,
    isError: error,
    refresh: mutate,
  };
}
