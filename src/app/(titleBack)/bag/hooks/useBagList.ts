import { useInfiniteScroll } from "ahooks";
import { useRef } from "react";
import { serverBagList } from "../server/api";
import { BagListResponse } from "../server/type";

export default function useBagList(order: string) {
  const pageSize = 20;
  const scrollRef = useRef<HTMLDivElement>(null);

  const fetchData = async (page: number): Promise<BagListResponse[]> => {
    try {
      const res = await serverBagList({
        page,
        pageSize,
        all: 0,
        order: order
      });
      
      if (res.code === 0 && res.body) {
        return res.body.data || [];
      }
      throw new Error(res.message || "Failed to fetch bag list");
    } catch (error) {
      throw error;
    }
  };

  const { data, loading, loadMore, loadingMore, noMore, mutate, reload } = useInfiniteScroll(
    async (d) => {
      const currentPage = d ? Math.floor(d.list.length / pageSize) + 1 : 1;
      const newData = await fetchData(currentPage);
      
      return {
        list: d ? [...d.list, ...newData] : newData,
        hasMore: newData.length === pageSize,
      };
    },
    {
      target: scrollRef,
      isNoMore: (d) => !d?.hasMore,
      reloadDeps: [order], // 当排序改变时自动重新加载
      threshold: 100, // 距离底部100px时触发加载
    }
  );

  return {
    data: data?.list || [],
    isLoading: loading,
    isLoadingMore: loadingMore,
    hasMore: !noMore,
    loadMore,
    mutate, // 刷新所有已加载数据，保持当前位置
    reload, // 重新开始加载（重置到第一页）
    scrollRef,
    // 为了兼容性，保留一些原有的 API
    page: { page: 1, pageSize },
    setPage: () => {}, // 无需手动设置页面
    refreshData: mutate, // 别名，方便理解
  };
}
