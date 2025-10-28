"use client";
import { useParams } from "next/navigation";

import useSWR from "swr";
import { getRollRoomDetail } from "../server/api";
import { RollRoomItemType } from "../server/type";
export default function useRollRoomDetail() {
  const { uid } = useParams();

  const fetcher = async (): Promise<RollRoomItemType | null> => {
    try {
      const res = await getRollRoomDetail(uid as string);
      if (res.code === 0 && res.body) {
        return res.body;
      }
      throw new Error(res.message || "Failed to fetch user info");
    } catch (error) {
      throw error;
    }
  };

  const { data, isLoading, error, mutate } = useSWR(
    ["roll/room/detail", uid],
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
    mutate,
  };
}
