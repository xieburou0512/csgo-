
import { useRef } from "react";
import { useInfiniteScroll } from "ahooks";
import { useUserHeight } from "~/src/app/hooks/useUserHeight";
import BasePagination from "~/src/app/components/BasePagination";
import Box from "~/src/app/(titleBack)/openBox/components/Box";
import useBoxRecent from "../hooks/useBoxRecent";

const BoxMoreList = () => {
  const handleChange = () => {
  };
  const { data, isLoading, loadMore, hasMore, isLoadingMore } = useBoxRecent();
  const { userHeight } = useUserHeight();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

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
    <>
      <div className=" pt-3">
        <div
          ref={scrollContainerRef}
          className="relative w-full flex flex-wrap justify-around gap-y-5  no-scrollbar overflow-y-auto"
          style={{ height: `calc(${userHeight}px - 11.5625rem)` }}
        >
          {isLoading && data.length === 0 && (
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
              onChange={handleChange}
              price={item.price}
              name={item.item_info.market_name_cn}
            />
          ))}
          
          {/* 底部加载更多指示器 */}
          {isLoadingMore && (
            <div className="w-full flex items-center justify-center py-4">
              <div className="w-8 h-8 border-2 border-t-transparent border-yellow-400 rounded-full animate-spin"></div>
              <span className="ml-2 text-yellow-400">加载更多...</span>
            </div>
          )}
          
          {/* 没有更多数据时的提示 */}
          {!hasMore && data.length > 0 && (
            <div className="w-full flex items-center justify-center py-4">
              <span className="text-gray-400">没有更多数据了</span>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
export default BoxMoreList;
