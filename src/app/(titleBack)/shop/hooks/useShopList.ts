import useSWR from "swr";
import { useInfiniteScroll } from "ahooks";
import { useRef, useState } from "react";

import { getShopList } from "../server/api";
import { ShopItemType } from "../server/type";

export default function useShopList({
    order,
    pageSize,
    search
}: {
    order: string;
    pageSize: number;
    search: string;
}) {
  const [shopList, setShopList] = useState<ShopItemType[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  const fetchData = async (page: number): Promise<ShopItemType[]> => {
    try {
      const res = await getShopList(order, page, pageSize, search);
      if (res.code === 0 && res.body) {
        return res.body.data || [];
      }
      throw new Error(res.message || "Failed to fetch shop list");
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
      reloadDeps: [order, search, pageSize],
    }
  );

  return {
    shopList: data?.list || [],
    isLoading: loading,
    loadingMore,
    hasMore: !noMore,
    mutate,
    reload,
    scrollRef,
  };
}
