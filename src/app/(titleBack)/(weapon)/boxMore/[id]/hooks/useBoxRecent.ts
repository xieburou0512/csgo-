"use client";
import { useState, useCallback } from "react";
import useSWR from "swr";

import { serverBoxRecent } from "../server/api";
import { useParams } from "next/navigation";
import { BoxRecentResponse } from "~/src/app/(titleBack)/openBox/server/type";

export default function useBoxRecent( custom_rarity?: string ) {
  const { id } = useParams();
  const [page, setPage] = useState({
    currentPage: 1,
    page: 1,
    pageSize: 20,
  });
  const [allData, setAllData] = useState<BoxRecentResponse[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const fetcher = async (): Promise<BoxRecentResponse[] | null> => {
    try {
      const res = await serverBoxRecent({
        key: id as string,
        page: page.currentPage,
        pageSize: page.pageSize,
        custom_rarity: custom_rarity || "",
      });
      if (res.code === 0 && res.body) {
        const newData = res.body.data;
        const totalPages = Math.ceil(res.body.total / page.pageSize);
        
        // 如果是第一页，重置数据
        if (page.currentPage === 1) {
          setAllData(newData);
        } else {
          // 如果不是第一页，追加数据
          setAllData(prev => [...prev, ...newData]);
        }
        
        setPage(prev => ({
          ...prev,
          page: totalPages,
        }));
        
        // 检查是否还有更多数据
        setHasMore(page.currentPage < totalPages);
        
        return newData;
      }
      throw new Error(res.message || "Failed to fetch user info");
    } catch (error) {
      throw error;
    }
  };

  const { data, isLoading, error, mutate } = useSWR(
    [id, page.page, page.pageSize, page.currentPage, custom_rarity],
    fetcher,
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
    }
  );

  const loadMore = useCallback(async () => {
    if (!hasMore || isLoadingMore || isLoading) return;
    
    setIsLoadingMore(true);
    try {
      const nextPage = page.currentPage + 1;
      setPage(prev => ({
        ...prev,
        currentPage: nextPage,
      }));
    } catch (error) {
    } finally {
      setIsLoadingMore(false);
    }
  }, [hasMore, isLoadingMore, isLoading, page.currentPage]);

  return {
    data: allData,
    isLoading,
    error,
    page,
    setPage,
    loadMore,
    hasMore,
    isLoadingMore,
  };
}
