"use client";
import { useState } from "react";
import {  getVipCaseList } from "../server/api";

import useSWR from "swr";

export default function useVipList() {


  const fetcher = async (): Promise<any[] | null> => {
    try {
      const res = await getVipCaseList();
      if (res.success && res.data) {
        return res.data.rows;
      }
      throw new Error(res.error || "Failed to fetch user info");
    } catch (error) {
      throw error;
    }
  };

  const { data, isLoading, error } = useSWR(
    ["vip/vipcase/list"],
    fetcher,
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
    }
  );
  
  return {
    data,
    isLoading,
    error,
  };
}