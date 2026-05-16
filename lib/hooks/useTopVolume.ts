"use client";

import useSWR from "swr";
import { getTopVolumeTokens, type TopVolumeToken } from "@/lib/liquid/data";

export function useTopVolume() {
  const { data, error, isLoading, mutate } = useSWR<TopVolumeToken[]>(
    "top-volume",
    getTopVolumeTokens,
    { refreshInterval: 30000 }
  );

  return {
    tokens: data ?? [],
    isLoading,
    isError: error,
    refresh: mutate,
  };
}
