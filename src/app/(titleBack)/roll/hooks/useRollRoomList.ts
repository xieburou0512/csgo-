"use client";
import { useState } from "react";

import useSWR from "swr";
import { getRollRoomList } from "../server/api";
import { RollRoomItemType } from "../server/type";

interface FilterParams {
  official?: 1 | 2;
  state?: 11;
  ever_joined?: 1;
  search?: string;
}

export default function useRollRoomList(filters?: FilterParams) {
  const [page, setPage] = useState({
    currentPage: 1,
    page: 1,
    pageSize: 10,
  });
  const [category, setCategory] = useState(1);

  const fetcher = async (): Promise<RollRoomItemType[] | null> => {
    try {
      const res = await getRollRoomList(
        page.currentPage, 
        page.pageSize,
        filters?.official,
        filters?.state,
        filters?.ever_joined,
        filters?.search
      );
      if (res.code === 0 && res.body) {
        return res.body.data;
      }
      throw new Error(res.message || "Failed to fetch user info");
    } catch (error) {
      throw error;
    }
  };

  const { data, isLoading, error } = useSWR(
    [
      "roll/room/list", 
      page.currentPage, 
      page.pageSize,
      filters?.official,
      filters?.state,
      filters?.ever_joined,
      filters?.search
    ],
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
    page,
    setPage,
    category,
    setCategory,
  };
}
