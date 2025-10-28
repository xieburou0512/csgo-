"use client";
import { useState } from "react";

import useSWR from "swr";
import { getuseRollRoomVictory } from "../server/api";
import { RollUserType } from "../server/type";
import { useParams } from "next/navigation";
export default function useRollRoomVictory() {
  const [page, setPage] = useState({
    currentPage: 1,
    page: 1,
    pageSize: 10,
  });
  const { uid } = useParams();

  const fetcher = async (): Promise<RollUserType[] | null> => {
    try {
      const res = await getuseRollRoomVictory(uid as string, page.currentPage, page.pageSize);
      if (res.code === 0 && res.body) {
        return res.body.data;
      }
      throw new Error(res.message || "Failed to fetch user info");
    } catch (error) {
      throw error;
    }
  };

  const { data, isLoading, error } = useSWR(
    ["roll/bets/list?victory=1", uid, page.currentPage, page.pageSize],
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
  };
}
