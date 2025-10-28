"use client";
import { useParams } from "next/navigation";
import useSWR from "swr";
import { getuseRollRoomBoxs } from "../server/api";
import { ItemInfoType, ItemPreviewType } from "../server/type";
import { useState, useEffect, useCallback } from "react";

export default function useRollRoomBoxs() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [allData, setAllData] = useState<ItemPreviewType[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const { uid } = useParams();

  const fetcher = async (): Promise<{data: ItemPreviewType[], total: number} | null> => {
    try {
      const res = await getuseRollRoomBoxs(uid as string, page, pageSize);
      if (res.code === 0 && res.body) {
        return {
          data: res.body.data,
          total: res.body.total || 0
        };
      }
      throw new Error(res.message || "Failed to fetch user info");
    } catch (error) {
      throw error;
    }
  };

  const { data, isLoading, error } = useSWR(
    ["roll/items/list", uid, page, pageSize],
    fetcher,
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
    }
  );

  // 累积数据
  useEffect(() => {
    if (data?.data) {
      if (page === 1) {
        // 第一页，直接设置数据
        setAllData(data.data);
      } else {
        // 后续页面，累积数据
        setAllData(prev => [...prev, ...data.data]);
      }
      
      // 检查是否还有更多数据
      const totalLoaded = (page - 1) * pageSize + data.data.length;
      setHasMore(totalLoaded < data.total);
    }
  }, [data, page, pageSize]);

  // 加载更多数据
  const loadMore = useCallback(() => {
    if (!isLoading && hasMore) {
      setPage(prev => prev + 1);
    }
  }, [isLoading, hasMore]);

  // 重置数据（用于刷新）
  const reset = useCallback(() => {
    setPage(1);
    setAllData([]);
    setHasMore(true);
  }, []);

  return {
    data: allData,
    isLoading,
    error,
    hasMore,
    loadMore,
    reset,
  };
}
