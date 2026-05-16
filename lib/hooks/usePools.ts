"use client";

import useSWR from "swr";
import { getPools, type Pool } from "@/lib/liquid/data";

export function usePools() {
  const { data, error, isLoading, mutate } = useSWR<Pool[]>(
    "pools",
    getPools,
    { refreshInterval: 30000 }
  );

  return {
    pools: data ?? [],
    isLoading,
    isError: error,
    refresh: mutate,
  };
}
