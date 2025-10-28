"use client";
import { useState } from "react";
import { getPeakFightBoxList } from "../server/api";
import { BoxItemType } from "../server/type";
import useSWR from "swr";

export default function useBoxList() {
  const [page, setPage] = useState({
    currentPage: 1,
    page: 1,
    pageSize: 50,
  });
  const [category, setCategory] = useState(1);

  const fetcher = async (): Promise<BoxItemType[] | null> => {
    try {
      const res = await getPeakFightBoxList(
        page.currentPage,
        page.pageSize,
        category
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
    ["box/battle/box/list", page.currentPage, page.pageSize, category],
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
