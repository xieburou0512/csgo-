"use client";
import { useState } from "react";
import {  getPeakFightType } from "../server/api";
import { RoomItemType, TypeItemType } from "../server/type";
import useSWR from "swr";

export default function usePeakFightType() {


  const fetcher = async (): Promise<TypeItemType[] | null> => {
    try {
      const res = await getPeakFightType();
      if (res.code === 0 && res.body) {
        return res.body.data;
      }
      throw new Error(res.message || "Failed to fetch user info");
    } catch (error) {
      throw error;
    }
  };

  const { data, isLoading, error } = useSWR(
    "box/battle/category/list",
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
