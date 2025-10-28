"use client";
import { useRef } from "react";
import { useInfiniteScroll } from "ahooks";
import useRechargeList from "../hooks/useRechargeList";
import { RechargeListResponse } from "../server/type";
import useTransferList from "../hooks/useTransferList";

const formatDate = (dateString: string) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};

const formatNumber = (num: number | string) => {
  const number = Number(num);
  if (isNaN(number)) return "0.00";
  return number.toFixed(2);
};

// 状态映射 - 赛博风格
const getStatusConfig = (state: number) => {
  switch (state) {
    case 0:
      return {
        text: "待支付",
        color:
          "bg-amber-400/10 text-amber-300 border border-amber-400/30 shadow-lg shadow-amber-400/20",
      };
    case 1:
      return {
        text: "已支付",
        color:
          "bg-cyan-400/10 text-cyan-300 border border-cyan-400/30 shadow-lg shadow-cyan-400/20",
      };
    case 2:
      return {
        text: "已取消",
        color:
          "bg-slate-400/10 text-slate-300 border border-slate-400/30 shadow-lg shadow-slate-400/20",
      };
    case 3:
      return {
        text: "支付失败",
        color:
          "bg-red-400/10 text-red-300 border border-red-400/30 shadow-lg shadow-red-400/20",
      };
    default:
      return {
        text: "未知",
        color:
          "bg-slate-400/10 text-slate-300 border border-slate-400/30 shadow-lg shadow-slate-400/20",
      };
  }
};

const TransferRecord = () => {
  const { data, isLoading, isLoadingMore, error, hasMore, loadMore } =
    useTransferList();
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
      threshold: 100,
    }
  );

  return (
    <div
      className="h-[calc(var(--vh,1vh)*100-3.875rem)] text-white"
      style={{
        background:
          "linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)",
      }}
    >
      {/* 头部标题区域 - 赛博风格 */}
      <div
        className="relative px-4 py-3 text-center border-b border-cyan-400/20"
        style={{
          background:
            "linear-gradient(90deg, #1a1a2e 0%, #16213e 50%, #1a1a2e 100%)",
          boxShadow: "0 1px 20px rgba(6, 182, 212, 0.1)",
        }}
      >
        <h1 className="text-lg font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent drop-shadow-lg">
          赠送记录
        </h1>
        {/* 赛博风格装饰线 */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60"></div>
      </div>

      {/* 内容区域 */}
      <div
        ref={scrollContainerRef}
        className="h-[calc(100%-3.5rem)] px-3 py-3 space-y-3 overflow-y-auto"
      >
        {/* 加载状态 - 赛博风格 */}
        {isLoading && (
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="bg-gray-900/40 border border-cyan-400/20 rounded-xl p-4 animate-pulse backdrop-blur-sm"
                style={{ boxShadow: "0 4px 20px rgba(6, 182, 212, 0.1)" }}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="h-3 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 rounded w-24"></div>
                    <div className="h-3 bg-gradient-to-r from-emerald-500/30 to-green-500/30 rounded w-20"></div>
                  </div>
                  <div className="h-4 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded w-full"></div>
                  <div className="flex items-center justify-between">
                    <div className="h-2.5 bg-gradient-to-r from-slate-500/30 to-gray-500/30 rounded w-16"></div>
                    <div className="h-2.5 bg-gradient-to-r from-slate-500/30 to-gray-500/30 rounded w-32"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 数据列表 - 赛博风格 */}
        {data && data.length > 0 && (
          <div className="space-y-3">
            {data.map((item: any) => {
              return (
                <div
                  key={item.id}
                  className="bg-gray-900/30 border border-cyan-400/20 rounded-xl backdrop-blur-sm hover:bg-gray-900/50 hover:border-cyan-400/40 transition-all duration-300 overflow-hidden group"
                  style={{
                    boxShadow: "0 4px 20px rgba(6, 182, 212, 0.05)",
                    background:
                      "linear-gradient(135deg, rgba(15, 23, 42, 0.6) 0%, rgba(30, 41, 59, 0.6) 100%)",
                  }}
                >
                  <div className="p-4 space-y-3">
                    {/* 第一行：时间 */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-sm shadow-cyan-400"></div>
                        <span className="text-cyan-300  text-xs">
                          物品ID:{item.package}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-sm shadow-cyan-400/50"></div>
                        <span className="text-cyan-300  text-xs">
                          {formatDate(item.update_time)}
                        </span>
                      </div>
                    </div>

                    {/* 第二行：物品名称 */}
                    <div className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-purple-400 rounded-full shadow-sm shadow-purple-400/50 mt-1.5"></div>
                      <div className="flex-1">
                        <span className="text-purple-300  text-xs block mb-1">
                          {item._package_label}
                        </span>
                      </div>
                    </div>

                    {/* 第三行：赠送人和接收人 */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full shadow-sm shadow-emerald-400/50"></div>
                        <span className="text-emerald-300  text-xs">
                          赠送人：
                        </span>
                        <span className="text-emerald-300 font-medium text-sm">
                          {item._src_user_label}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full shadow-sm shadow-blue-400/50"></div>
                        <span className="text-blue-300  text-xs">接收人：</span>
                        <span className="text-blue-300 font-medium text-sm">
                          {item._dest_user_label}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 空状态 - 赛博风格 */}
        {!isLoading && (!data || data.length === 0) && (
          <div className="text-center py-10">
            <div
              className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-slate-800/50 to-slate-900/50 flex items-center justify-center border border-cyan-400/30"
              style={{ boxShadow: "0 0 20px rgba(6, 182, 212, 0.1)" }}
            >
              <div className="w-8 h-8 border-2 border-cyan-400/60 border-dashed rounded-full"></div>
            </div>
            <p className="text-cyan-300 text-sm mb-2 font-medium">
              暂无赠送记录
            </p>
            <p className="text-slate-400 text-xs">您还没有任何赠送记录</p>
          </div>
        )}

        {/* 加载更多指示器 - 赛博风格 */}
        {isLoadingMore && (
          <div
            className="bg-gray-900/40 border border-cyan-400/20 rounded-xl p-3 backdrop-blur-sm"
            style={{ boxShadow: "0 4px 20px rgba(6, 182, 212, 0.1)" }}
          >
            <div className="flex items-center justify-center gap-2">
              <div
                className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin"
                style={{
                  filter: "drop-shadow(0 0 4px rgba(6, 182, 212, 0.5))",
                }}
              ></div>
              <span className="text-xs text-cyan-300 font-medium">
                加载中...
              </span>
            </div>
          </div>
        )}

        {/* 没有更多数据提示 - 赛博风格 */}
        {!hasMore && data && data.length > 0 && (
          <div className="text-center py-4">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/50 border border-slate-600/40 backdrop-blur-sm"
              style={{ boxShadow: "0 2px 10px rgba(100, 116, 139, 0.2)" }}
            >
              <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
              <span className="text-xs text-slate-300">已加载全部数据</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TransferRecord;
