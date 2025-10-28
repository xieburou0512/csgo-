"use client";

import { getRoomDetail } from "../server/api";
import { RoomDetailType } from "../server/type";
import useSWR from "swr";
import { useParams } from "next/navigation";

export default function useRoomDetail() {
  const { shortId } = useParams();

  const fetcher = async (): Promise<RoomDetailType> => {
    try {
      const res = await getRoomDetail(shortId as string);
      if (res.code === 0 && res.body) {
        return res.body;
      }
      throw new Error(res.message || "获取房间信息失败");
    } catch (error) {
      throw error;
    }
  };

  const { data, isLoading, error, mutate } = useSWR(
    shortId ? `api/box/room/detail?short_id=${shortId}` : null,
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
