"use client";
import { useState, useCallback } from "react";
import useSWRInfinite from "swr/infinite";
import { WithdrawListResponse } from "../server/type";
import { serverTransferList, serverWithdrawList } from "../server/api";

export default function useWithdrawList() {
  const pageSize = 20; // 每页加载更多数据

  const getKey = (pageIndex: number, previousPageData: any) => {
    // 如果是第一页，或者之前没有数据，返回第一页
    if (pageIndex === 0) return { page: 1, pageSize };
    
    // 如果上一页没有数据，说明已经到底了
    if (!previousPageData || !previousPageData.data || previousPageData.data.length === 0) {
      return null;
    }
    
    // 如果已加载的总数据量达到了总数，说明已经到底了
    if (previousPageData.loadedTotal >= previousPageData.total) {
      return null;
    }
    
    // 返回下一页的参数
    return { page: pageIndex + 1, pageSize };
  };

  const fetcher = async (params: { page: number; pageSize: number }) => {
    const res = await serverTransferList(params);
    if (res.success && res.data) {
      return {
        data: res.data.rows,
        total: res.data.row_pages.total,
        currentPage: params.page,
        loadedTotal: params.page * pageSize, // 当前已加载的总数据量
      };
    }
    throw new Error(res.error || "Failed to fetch withdraw list");
  };

  const { data, error, isLoading, isValidating, mutate, size, setSize } = useSWRInfinite(
    getKey,
    fetcher,
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
      revalidateOnMount: true,
    }
  );

  // 扁平化所有页面的数据
  const flatData = data ? data.flatMap(page => page.data) : [];
  
  // 是否还有更多数据 - 基于实际数据量判断
  const hasMore = data && data.length > 0 
    ? flatData.length < data[data.length - 1]?.total 
    : true;
  
  // 是否正在加载更多
  const isLoadingMore = isLoading || (size > 0 && data && typeof data[size - 1] === "undefined");

  // 加载更多数据
  const loadMore = useCallback(() => {
    if (!isLoadingMore && hasMore) {
      setSize(size + 1);
    }
  }, [isLoadingMore, hasMore, size, setSize]);

  return {
    data: flatData,
    isLoading,
    isLoadingMore,
    error,
    hasMore,
    loadMore,
    mutate,
  };
}
