"use client";

import useSWR from "swr";
import { getTokens, type Token } from "@/lib/liquid/data";

export function useTokens() {
  const { data, error, isLoading, mutate } = useSWR<Token[]>(
    "tokens",
    getTokens,
    { refreshInterval: 30000 }
  );

  return {
    tokens: data ?? [],
    isLoading,
    isError: error,
    refresh: mutate,
  };
}
