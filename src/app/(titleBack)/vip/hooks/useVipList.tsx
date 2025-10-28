
"use client";
import { useState } from "react";
import {  getVipCaseList, getVipList } from "../server/api";

import useSWR from "swr";

export default function useVipBox() {


  const fetcher = async (): Promise<any[] | null> => {
    try {
      const res = await getVipList();
      if (res.success && res.data) {
        return res.data.rows;
      }
      throw new Error(res.error || "Failed to fetch user info");
    } catch (error) {
      throw error;
    }
  };

  const { data, isLoading, error } = useSWR(
    ["vip/viplevel/list"],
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
