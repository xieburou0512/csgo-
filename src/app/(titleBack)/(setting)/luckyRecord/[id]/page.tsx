"use client";
import Box from "../../../openBox/components/Box";
import { useUserHeight } from "~/src/app/hooks/useUserHeight";
import BasePagination from "~/src/app/components/BasePagination";
import useBoxRecent from "../../../(weapon)/boxMore/[id]/hooks/useBoxRecent";
import { useInfiniteScroll } from "ahooks";
import { useRef } from "react";

const luckyRecord = () => {
  const { userHeight } = useUserHeight();
  const { data, isLoading, error, loadMore, hasMore, isLoadingMore } = useBoxRecent("e4ae39");
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  const handleChange = () => {
  };

  // 使用 ahooks 的 useInfiniteScroll
  useInfiniteScroll(
    async () => {
      if (hasMore && !isLoadingMore) {
        loadMore();
        return { list: data || [] };
      }
      return { list: data || [] };
    },
    {
      target: scrollContainerRef,
      isNoMore: () => !hasMore,
      threshold: 100, // 距离底部100px时触发
    }
  );

  return (
    <div className=" h-[calc(var(--vh,1vh)*100-3.875rem)] px-11 pt-20 flex flex-col justify-between">
      <div
        ref={scrollContainerRef}
        className="relative w-full flex flex-wrap justify-around gap-y-5  no-scrollbar overflow-y-auto"
        style={{ height: `calc(${userHeight}px - 13.75rem)` }}
      >
        {isLoading && data?.length === 0 && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center z-10 rounded-lg">
            <div className="w-12 h-12 border-4 border-t-transparent border-yellow-400 rounded-full animate-spin"></div>
          </div>
        )}
        {data?.map((item, index) => (
          <Box
            key={`${item.id}-${index}`}
            level={item.item_info.custom_rarity}
            className=" w-[7.125rem] h-[7.6875rem]"
            weapon={item.item_info.icon_url}
            id={index}
            type={2}
            active={true}
            name={item.item_info.market_name_cn}
            price={item.price}
            onChange={handleChange}
          />
        ))}
        {isLoadingMore && (
          <div className="w-full flex items-center justify-center py-4">
            <div className="w-8 h-8 border-2 border-t-transparent border-yellow-400 rounded-full animate-spin"></div>
            <span className="ml-2 text-yellow-400">加载更多...</span>
          </div>
        )}
        {!hasMore && data && data.length > 0 && (
          <div className="w-full flex items-center justify-center py-4">
            <span className="text-gray-400">没有更多数据了</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default luckyRecord;
