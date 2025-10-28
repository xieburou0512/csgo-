"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import { useParams } from "next/navigation";
import useSWR from "swr";
import { getuseRollRoomUser } from "../server/api";
import { RollUserType } from "../server/type";

export default function useRollRoomUser() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(9);
  const [allData, setAllData] = useState<RollUserType[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const isLoadingMore = useRef(false); // 防止重复加载的标记
  const { uid } = useParams();

  const fetcher = async (): Promise<{data: RollUserType[], total: number} | null> => {
    try {
      const res = await getuseRollRoomUser(uid as string, page, pageSize);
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

  const { data, isLoading, error, mutate } = useSWR(
    ["api/roll/bets/list", uid, page, pageSize, 0],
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
      
      // 请求完成后重置加载标记
      isLoadingMore.current = false;
    }
  }, [data, page, pageSize]);

  // 加载更多数据
  const loadMore = useCallback(() => {
    // 防止重复加载
    if (!isLoading && hasMore && !isLoadingMore.current) {
      isLoadingMore.current = true;
      setPage(prev => prev + 1);
    }
  }, [isLoading, hasMore]);

  // 重置数据（用于刷新）
  const reset = useCallback(() => {
    setPage(1);
    setAllData([]);
    setHasMore(true);
    isLoadingMore.current = false;
  }, []);

  return {
    data: allData,
    isLoading: isLoading || isLoadingMore.current,
    error,
    hasMore,
    loadMore,
    reset,
    mutate,
  };
}
