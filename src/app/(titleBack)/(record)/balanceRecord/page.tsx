"use client";
import {
  Table,
  TableHeader,
  TableBody,
  TableColumn,
  TableRow,
  TableCell,
} from "@heroui/table";
import { useRef } from "react";
import { useInfiniteScroll } from "ahooks";
import useBalanceList from "../hooks/useBalanceList";
import { BalanceListResponse } from "../server/type";
import JTImage from "~/src/app/components/JTImage";
import { formatDate, formatNumber } from "~/src/utils/format";
import getImageUrl from "~/src/utils/image";


const BalanceRecord = () => {
  const { data, isLoading, isLoadingMore, error, hasMore, loadMore } =
    useBalanceList();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // 使用 ahooks 的 useInfiniteScroll
  useInfiniteScroll(
    async () => {
      if (hasMore && !isLoadingMore) {
        loadMore();
        return { list: data || [] }; // 返回包含 list 属性的对象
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
    <div className="h-[calc(var(--vh,1vh)*100-3.875rem)] px-2 dark w-full flex flex-col pb-5">
      <div className="w-full flex justify-center py-5">
        <JTImage src={getImageUrl("record/balanceBg.png")} alt="headerBg" className=" aspect-[301/78] w-[18.75rem]" />
      </div>

      <div
        ref={scrollContainerRef}
        className="flex-1 rounded-lg overflow-hidden overflow-y-auto no-scrollbar"
      >
        <Table
          aria-label="余额记录表格"
          classNames={{
            base: "bg-[#273338] rounded-lg shadow-xl border border-slate-600/40",
            wrapper: "bg-transparent shadow-none p-0",
            table: "bg-transparent",
            thead: "bg-[#1e2a2f]",
            tbody: "bg-transparent",
            tr: [
              // 表头行样式
              "group-aria-[headerrow=true]:bg-[#1e2a2f]",
              "group-aria-[headerrow=true]:border-b",
              "group-aria-[headerrow=true]:border-slate-600/50",
              // 数据行样式
              "hover:bg-slate-700/20",
              "border-b border-slate-600/20",
              "transition-colors duration-200",
              "data-[odd=true]:bg-slate-800/10",
            ],
            th: [
              "bg-[#1e2a2f]",
              "text-slate-300",
              "font-mono",
              "text-xs",
              "font-semibold",
              "uppercase",
              "tracking-wider",
              "border-b border-slate-600/40",
              "whitespace-nowrap",
              "px-3 py-3",
            ],
            td: [
              "text-slate-200",
              "font-mono",
              "text-xs",
              "whitespace-nowrap",
              "overflow-hidden",
              "text-ellipsis",
              "px-3 py-2",
              "bg-transparent",
            ],
            emptyWrapper: "text-slate-400 font-mono text-center py-8",
            loadingWrapper: "text-slate-400 font-mono",
          }}
          color="default"
          isStriped
          isCompact
        >
          <TableHeader>
            <TableColumn>日期</TableColumn>
            <TableColumn>描述</TableColumn>
            <TableColumn>数量</TableColumn>
            <TableColumn>余额</TableColumn>
          </TableHeader>
          <TableBody
            items={data || []}
            isLoading={isLoading}
            emptyContent={"暂无记录"}
          >
            {(item: BalanceListResponse) => (
              <TableRow key={item.id}>
                <TableCell>
                  <div className="truncate text-slate-400 text-[0.625rem]">
                    {formatDate(item.create_time)}
                  </div>
                </TableCell>
                <TableCell>
                  <div
                    className="truncate text-slate-200 text-[0.6875rem]"
                    title={item.reason}
                  >
                    {item.reason}
                  </div>
                </TableCell>
                <TableCell>
                  <span
                    className={`text-[0.6875rem] font-semibold ${
                      Number(item.balance_changed) > 0
                        ? "text-green-400"
                        : Number(item.balance_changed) < 0
                        ? "text-red-400"
                        : "text-slate-400"
                    }`}
                  >
                    {Number(item.balance_changed) > 0 ? "+" : ""}
                    {formatNumber(item.balance_changed)}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <div className="w-1 h-1 bg-green-400 rounded-full opacity-70"></div>
                    <span className="text-green-400 text-[0.6875rem] font-semibold">
                      {formatNumber(item.balance_after)}
                    </span>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        {/* 加载更多指示器 */}
        {isLoadingMore && (
          <div className="flex justify-center items-center py-4 bg-[#273338] border-t border-slate-600/20">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-mono">
              <div className="w-4 h-4 border-2 border-slate-400 border-t-transparent rounded-full animate-spin"></div>
              加载中...
            </div>
          </div>
        )}

        {/* 没有更多数据提示 */}
        {!hasMore && data && data.length > 0 && (
          <div className="flex justify-center items-center py-4 bg-[#273338] border-t border-slate-600/20">
            <div className="text-slate-500 text-xs font-mono">
              已加载全部数据
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BalanceRecord;
