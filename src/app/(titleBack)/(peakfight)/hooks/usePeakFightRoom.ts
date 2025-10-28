"use client";
import React, { useState, useMemo, useCallback } from "react";
import { getPeakFightRoom } from "../server/api";
import { RoomItemType } from "../server/type";
import useSWRInfinite from "swr/infinite";

export default function usePeakFightRoom() {
  const [state, setState] = useState<"3" | "5" | "11" | "99999">("3");
  const [bet_kind, setBetKind] = useState<"0" | "1" | "2">("0");
  const pageSize = 10;

  // 使用useCallback来memoize getKey函数，避免重复请求
  const getKey = useCallback((pageIndex: number, previousPageData: any) => {
    // 如果没有更多数据，返回null
    if (previousPageData && (!previousPageData.rows || previousPageData.rows.length === 0)) {
      return null;
    }
    // 第一页的key
    return `dapi/caseroom1/list?_page=${pageIndex + 1}&_perpage=${pageSize}&state=${state}&bet_kind=${bet_kind}`;
  }, [state, bet_kind, pageSize]);

  const fetcher = async (key: string): Promise<{ rows: RoomItemType[]; total: number }> => {
    try {
      // 从key中提取page参数
      const urlParams = new URLSearchParams(key.split('?')[1]);
      const page = parseInt(urlParams.get('_page') || '1');
      
      const res = await getPeakFightRoom(
        page,
        pageSize,
        bet_kind,
        state
      );
      
      if (res.success && res.data) {
        return {
          rows: res.data.rows,
          total: res.data.row_pages.total
        };
      }
      
      throw new Error(res.error || "Failed to fetch rooms");
    } catch (error) {
      throw error;
    }
  };

  const {
    data: pages,
    isLoading,
    error,
    size,
    setSize,
    isValidating,
    mutate
  } = useSWRInfinite(getKey, fetcher, {
    revalidateOnFocus: false,
    shouldRetryOnError: false,
  });

  // 合并所有页面的数据
  const data = useMemo(() => {
    if (!pages) return [];
    return pages.flatMap(page => page.rows);
  }, [pages]);

  // 判断是否还有更多数据
  const hasMore = useMemo(() => {
    if (!pages || pages.length === 0) return true;
    const lastPage = pages[pages.length - 1];
    return lastPage.rows.length === pageSize;
  }, [pages]);

  // 加载更多数据
  const loadMore = useCallback(async () => {
    if (!hasMore || isLoading || isValidating) return;
    await setSize(size + 1);
  }, [hasMore, isLoading, isValidating, size, setSize]);

  // 手动处理滚动检测
  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    if (target.scrollTop + target.clientHeight >= target.scrollHeight - 50) {
      loadMore();
    }
  }, [loadMore]);

  // 重置数据（当筛选条件变化时）- 优化依赖项
  const resetData = useCallback(() => {
    setSize(1);
    mutate();
  }, [setSize, mutate]);

  return {
    data,
    isLoading,
    error,
    hasMore,
    loadMore,
    resetData,
    handleScroll,
    state,
    setState,
    bet_kind,
    setBetKind,
  };
}
