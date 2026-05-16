"use client";

import useSWR from "swr";
import { getTransactions, type Transaction } from "@/lib/liquid/data";

export function useTransactions() {
  const { data, error, isLoading, mutate } = useSWR<Transaction[]>(
    "transactions",
    getTransactions,
    { refreshInterval: 5000 }
  );

  return {
    transactions: data ?? [],
    isLoading,
    isError: error,
    refresh: mutate,
  };
}
