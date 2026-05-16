"use client";

import useSWR from "swr";
import { getDashboardStats } from "@/lib/liquid/data";

export function useDashboardStats() {
  const { data, error, isLoading } = useSWR(
    "dashboard-stats",
    getDashboardStats,
    { refreshInterval: 15000 }
  );

  return {
    stats: data,
    isLoading,
    isError: error,
  };
}
