"use client";
import { useRef } from "react";
import { useInfiniteScroll } from "ahooks";
import useWithdrawList from "../hooks/useWithdrawList";
import { WithdrawListResponse } from "../server/type";
import { formatDate, formatNumber, formatName } from "~/src/utils/format";
import useUserInfo from "~/src/app/hooks/user/useUserInfo";
import Image from "next/image";
import JTCSImage from "~/src/app/components/JTCSImage";

// 状态映射 - 赛博风格
const getStatusConfig = (state: number, zbt: number) => {
  switch (state) {
    case 0:
      return {
        text: "初始状态",
        color:
          "bg-amber-400/10 text-amber-300 border border-amber-400/30 shadow-lg shadow-amber-400/20",
      };
    case 1:
      return {
        text: "已接受报价",
        color:
          "bg-cyan-400/10 text-cyan-300 border border-cyan-400/30 shadow-lg shadow-cyan-400/20",
      };
    case 2: {
      if (zbt === 11)
        return {
          text: "已拒绝，请联系客服处理",
          color:
            "bg-red-400/10 text-red-300 border border-red-400/30 shadow-lg shadow-red-400/20",
        };
      return {
        text: "已取消",
        color:
          "bg-red-400/10 text-red-300 border border-red-400/30 shadow-lg shadow-red-400/20",
      };
    }
    case 11:
      return {
        text: "等待购买",
        color:
          "bg-orange-400/10 text-orange-300 border border-orange-400/30 shadow-lg shadow-orange-400/20",
      };
    case 12:
      return {
        text: "请求购买",
        color:
          "bg-blue-400/10 text-blue-300 border border-blue-400/30 shadow-lg shadow-blue-400/20",
      };
    case 15:
      if (zbt === 0)
        return {
          text: "发货中",
          color:
            "bg-green-400/10 text-green-300 border border-green-400/30 shadow-lg shadow-green-400/20",
        };
      if (zbt === 1)
        return {
          text: "等待发送报价",
          color:
            "bg-green-400/10 text-green-300 border border-green-400/30 shadow-lg shadow-green-400/20",
        };
      if (zbt === 3)
        return {
          text: "等待交易",
          color:
            "bg-green-400/10 text-green-300 border border-green-400/30 shadow-lg shadow-green-400/20",
        };
      if (zbt === 4)
        return {
          text: "已接受",
          color:
            "bg-green-400/10 text-green-300 border border-green-400/30 shadow-lg shadow-green-400/20",
        };
      if (zbt === 10)
        return {
          text: "已接受",
          color:
            "bg-green-400/10 text-green-300 border border-green-400/30 shadow-lg shadow-green-400/20",
        };
      if (zbt === 11)
        return {
          text: "已取消",
          color:
            "bg-red-400/10 text-red-300 border border-red-400/30 shadow-lg shadow-red-400/20",
        };
    case 16:
      return {
        text: "取消中",
        color:
          "bg-yellow-400/10 text-yellow-300 border border-yellow-400/30 shadow-lg shadow-yellow-400/20",
      };
    case 21:
      return {
        text: "买家取消",
        color:
          "bg-pink-400/10 text-pink-300 border border-pink-400/30 shadow-lg shadow-pink-400/20",
      };
    case 22:
      return {
        text: "价格取消",
        color:
          "bg-red-400/10 text-red-300 border border-red-400/30 shadow-lg shadow-red-400/20",
      };
    case 23:
      return {
        text: "库存不足",
        color:
          "bg-violet-400/10 text-violet-300 border border-violet-400/30 shadow-lg shadow-violet-400/20",
      };
    case 24:
      return {
        text: "扎比特取消",
        color:
          "bg-indigo-400/10 text-indigo-300 border border-indigo-400/30 shadow-lg shadow-indigo-400/20",
      };
    case 50:
      return {
        text: "待审核",
        color:
          "bg-green-400/10 text-green-300 border border-green-400/30 shadow-lg shadow-green-400/20",
      };
    default:
      return {
        text: "未知",
        color:
          "bg-slate-400/10 text-slate-300 border border-slate-400/30 shadow-lg shadow-slate-400/20",
      };
  }
};

// 解析交易链接函数 - 赛博风格
const parseTradeUrl = (
  tradeUrls: string | null | undefined,
  currentTradeUrl: string
) => {
  if (!tradeUrls || !currentTradeUrl) return null;

  try {
    const urls = JSON.parse(tradeUrls);
    if (!Array.isArray(urls)) return null;

    const index = urls.findIndex((url) => url === currentTradeUrl);
    if (index === -1) return null;

    const labels = ["主号", "副一", "副二"];
    const colors = [
      "bg-blue-500/15 text-blue-300 border border-blue-400/40 shadow-md shadow-blue-400/25",
      "bg-emerald-500/15 text-emerald-300 border border-emerald-400/40 shadow-md shadow-emerald-400/25",
      "bg-purple-500/15 text-purple-300 border border-purple-400/40 shadow-md shadow-purple-400/25",
    ];

    return {
      label: labels[index] || `副${index}`,
      color:
        colors[index] ||
        "bg-gray-500/15 text-gray-300 border border-gray-400/40",
    };
  } catch (error) {
    return null;
  }
};

const WithdrawRecord = () => {
  const { data, isLoading, isLoadingMore, error, hasMore, loadMore } =
    useWithdrawList();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { userInfo } = useUserInfo();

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
        <h1 className="text-1.125rem font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent drop-shadow-lg">
          提货记录
        </h1>
        {/* 赛博风格装饰线 */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60"></div>
      </div>

      {/* 内容区域 */}
      <div
        ref={scrollContainerRef}
        className="h-[calc(100%-3.5rem)] px-3 pt-3 pb-14 space-y-3 overflow-y-auto no-scrollbar"
      >
        {/* 加载状态 - 赛博风格 */}
        {isLoading && (
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="bg-gray-900/40 border border-cyan-400/20 rounded-xl p-3 animate-pulse backdrop-blur-sm"
                style={{ boxShadow: "0 4px 20px rgba(6, 182, 212, 0.1)" }}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-14 h-14 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg border border-cyan-400/30"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-3 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 rounded w-3/4"></div>
                    <div className="h-2.5 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded w-1/2"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 数据列表 - 赛博风格 */}
        {data && data.length > 0 && (
          <div className="space-y-2.5">
            {data.map((item: WithdrawListResponse) => {
              const statusConfig = getStatusConfig(item.state, item.zbt_state);
              const nameInfo = formatName(item.item_info.market_name_cn || "");
              const tradeUrlInfo = parseTradeUrl(
                userInfo?.profile?.tradeurl,
                item.trade_url
              );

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
                  {/* 主要内容区域 */}
                  <div className="p-4">
                    {/* 第一行：订单号和状态 - 最重要信息 */}
                    <div className="flex items-center justify-between mb-3 gap-3">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-400 rounded-full shadow-sm shadow-blue-400/50"></div>
                        <span className="text-blue-300  text-[0.625rem] font-semibold">
                          订单号：
                          {item.out_trade_no ? item.out_trade_no : "请联系客服"}
                        </span>
                      </div>
                    </div>
                    <div className="mb-3 w-full flex justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-emerald-400 rounded-full shadow-sm shadow-emerald-400/50"></div>
                        <span className="text-emerald-300 font-semibold text-1rem drop-shadow-sm">
                          价格：¥{formatNumber(item.amount)}
                        </span>
                      </div>
                      <div
                        className={`px-3 py-1.5 rounded-full text-[0.625rem] font-semibold ${statusConfig.color}`}
                      >
                        {statusConfig.text}
                      </div>
                    </div>
                    {/* 第二行：商品名称 */}
                    <div className="mb-3 w-full flex justify-between items-center">
                      <h3 className="text-1rem font-medium bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent leading-tight">
                        {nameInfo.name || item.item_info.market_name_cn}
                        {nameInfo.abradability && (
                          <span className="text-cyan-300/70 ml-1  text-[0.625rem]">
                            ({nameInfo.abradability})
                          </span>
                        )}
                      </h3>
                      {nameInfo.gunName && (
                        <span
                          className=" text-[0.625rem] bg-slate-800/50 px-2 py-0.5 rounded-md border border-slate-600/50 font-medium"
                          style={{
                            color:
                              "#" + item.item_info.rarity_color || "#94a3b8",
                            textShadow: `0 0 8px ${
                              item.item_info.rarity_color
                                ? "#" + item.item_info.rarity_color + "40"
                                : "transparent"
                            }`,
                          }}
                        >
                          {nameInfo.gunName}
                        </span>
                      )}
                    </div>

                    {/* 第四行：时间 */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 bg-slate-400 rounded-full shadow-sm shadow-slate-400/50"></div>
                      <span className="text-slate-300 font-mono  text-[0.625rem]">
                        {formatDate(item.create_time)}
                      </span>
                    </div>

                    {/* 交易链接信息 - 次要信息 */}
                    {item.trade_url && (
                      <div className="pt-3 border-t border-slate-600/30">
                        <div className="flex items-center gap-2 text-0.75rem">
                          <div className="w-2 h-2 bg-purple-400 rounded-full shadow-sm shadow-purple-400/50"></div>
                          <span className="text-purple-300 font-medium">
                            提货账号：
                          </span>
                          {tradeUrlInfo ? (
                            <span
                              className={`px-2 py-1 rounded-md font-medium ${tradeUrlInfo.color}`}
                            >
                              {tradeUrlInfo.label}
                            </span>
                          ) : (
                            <span className="text-slate-400">未知</span>
                          )}
                        </div>
                      </div>
                    )}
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
            <p className="text-cyan-300  text-[0.625rem] mb-2 font-medium">
              暂无提货记录
            </p>
            <p className="text-slate-400 text-0.75rem">您还没有任何提货记录</p>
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
              <span className="text-0.75rem text-cyan-300 font-medium">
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
              <span className="text-0.75rem text-slate-300">
                已加载全部数据
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WithdrawRecord;
