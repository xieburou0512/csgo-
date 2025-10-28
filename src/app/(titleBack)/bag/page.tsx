"use client";

import BagHeader from "./components/BagHeader";
import useBagList from "./hooks/useBagList";
import { useEffect, useMemo, useState } from "react";
import { BagListResponse } from "./server/type";
import { toast } from "../../components/BaseToast";
import { serverBreak } from "../openBox/server/api";
import Box from "../openBox/components/Box";
import JTImage from "../../components/JTImage";
import { showBagModal } from "./components/BagModal";
import getImageUrl from "~/src/utils/image";
import useUserInfo from "../../hooks/user/useUserInfo";
import { useRouter } from "next/navigation";
import { showGiftModal } from "./components/GiftModal";
interface WithdrawResult {
  success: boolean;
  message: string;
}

const Page = () => {
  const [order, setOrder] = useState<string>("-create_time");
  const {
    data,
    isLoading,
    isLoadingMore,
    hasMore,
    loadMore,
    mutate,
    reload,
    scrollRef,
    refreshData,
  } = useBagList(order);
  const { mutate: userMutate } = useUserInfo();
  const { refresh } = useRouter();
  const [select, setSelect] = useState<BagListResponse[]>([]);
  const [selectAll, setSelectAll] = useState(false);

  const handleOrderChange = (order: string) => {
    setOrder(order);
    // 排序改变时清空选择状态，ahooks会自动重新加载数据
    setSelect([]);
  };

  const withdraw = async () => {
    try {
      const result = (await showBagModal({
        uids: select.map((item) => item.uid),
      })) as WithdrawResult | undefined;

      if (result && result.success) {
        // 提取成功，重新加载数据
        reload();
        setSelect([]);
        userMutate();
      }
      // 如果提取失败，BagModal内部已经显示了错误提示，这里不需要额外处理
    } catch (error: any) {
      // 处理其他可能的错误（比如网络错误等）
      toast.error(error.message || "操作失败", { id: "withdraw" });
    }
  };
  const breakBox = async () => {
    try {
      const res = await serverBreak({
        uids: select.map((item) => item.uid),
      });
      if (res.code === 0) {
        toast.success("分解成功!", { id: "breakBox" });
        // 重新加载数据
        reload();
        // 同时刷新用户信息（分解后可能获得余额）
        userMutate();
      }
      setSelect([]);
    } catch (error: any) {
      toast.error(error.message || "分解失败!", { id: "breakBox" });
    }
  };
  const gift = async () => {
    if (select.length > 1) {
      toast.error("只能选择一个物品进行赠送", { id: "gift" });
      return;
    }
    try {
      const result = (await showGiftModal({
        uids: select.map((item) => item.uid),
      })) as WithdrawResult | undefined;

      if (result && result.success) {
        // 提取成功，重新加载数据
        reload();
        setSelect([]);
        userMutate();
      }
      // 如果提取失败，BagModal内部已经显示了错误提示，这里不需要额外处理
    } catch (error: any) {
      // 处理其他可能的错误（比如网络错误等）
      toast.error(error.message || "操作失败", { id: "withdraw" });
    }
  };
  const priceNumber = useMemo(() => {
    return select.reduce((acc, item) => acc + item.price, 0);
  }, [select]);
  const selectAllBtn = () => {
    setSelectAll(!selectAll);
    if (selectAll) {
      setSelect([]);
    } else {
      setSelect(data);
    }
  };
  useEffect(() => {
    if (data && selectAll) {
      setSelect(data);
    }
  }, [data, selectAll]);
  return (
    <div className="relative h-full pt-[6.875rem]">
      <div className=" absolute top-0 left-0 w-full flex flex-col z-20 gap-2 px-6">
        <BagHeader order={order} onOrderChange={handleOrderChange} />
        <div className="flex justify-between items-center pl-4">
          <div
            className={` flex items-center gap-1 text-sm cursor-pointer ${
              selectAll ? "text-[#9353d3]" : "text-white"
            }`}
            onClick={selectAllBtn}
          >
            <div
              className={`w-4 h-4 p-px border-2 border-[#3f3f46] rounded-full flex justify-center items-center `}
            >
              <div
                className={`w-full h-full  rounded-full ${
                  selectAll ? "bg-[#9353d3]" : ""
                }`}
              ></div>
            </div>
            选取全部
          </div>
          <JTImage
            src={getImageUrl("bag/price.png")}
            alt="price"
            className="w-[12.9375rem] h-[2.375rem]"
            childrenClassName="flex justify-center items-center text-white text-sm gap-2"
          >
            <div>件数：{select.length}</div>
            <div className="flex items-center gap-1 text-money">
              <JTImage
                src={getImageUrl("header/icon1.png")}
                alt="money"
                className="w-[1rem]  aspect-[12/13] scale-75"
              />
              {priceNumber?.toFixed(2)}
            </div>
          </JTImage>
        </div>
      </div>

      {data && (
        <div
          ref={scrollRef}
          className="grid grid-cols-2 gap-2 place-items-center max-w-full gap-y-5 h-[calc(var(--vh,1vh)*100-14.4375rem)] pt-5 overflow-y-auto no-scrollbar px-10 "
        >
          {data.map((item, index) => (
            <div
              className=" w-full flex justify-center items-center"
              key={index}
            >
              <Box
                weapon={item.item_info.icon_url}
                level={item.item_info.custom_rarity || "e4ae39"}
                name={item.item_info.market_name_cn}
                price={item.price}
                type={2}
                className=" w-[7.125rem] h-[7.6875rem] "
                active={true}
                shadow={`${
                  select.some((selectedItem) => selectedItem.uid === item.uid)
                    ? "0 0 1.5625rem 0.3125rem rgba(0,132,255,1)"
                    : ""
                }`}
                onChange={() => {
                  setSelect((prev) => {
                    const isSelected = prev.some(
                      (selectedItem) => selectedItem.uid === item.uid
                    );
                    if (isSelected) {
                      // 如果已选中，则取消选中
                      return prev.filter(
                        (selectedItem) => selectedItem.uid !== item.uid
                      );
                    } else {
                      // 如果未选中，则添加到选中列表
                      return [...prev, item];
                    }
                  });
                }}
              />
            </div>
          ))}

          {/* 加载更多提示 */}
          {isLoadingMore && (
            <div className="col-span-2 flex items-center justify-center py-4">
              <div className="flex items-center gap-2 text-gray-400">
                <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                <span>加载中...</span>
              </div>
            </div>
          )}

          {/* 没有更多数据提示 */}
          {!hasMore && data.length > 0 && !isLoadingMore && (
            <div className="col-span-2 flex items-center justify-center py-4">
              <div className="text-white text-sm">已经到底啦~</div>
            </div>
          )}
        </div>
      )}
      <div className="absolute bottom-0 left-0 w-full h-[3.75rem] z-20">
        <JTImage
          src={getImageUrl("bag/footerBg.png")}
          alt="footerBg"
          className=" w-full h-[3.75rem]"
          childrenClassName="flex justify-end items-center gap-2 px-4"
        >
          <JTImage
            src={getImageUrl("peakfight/create/clear.png")}
            alt="clear"
            className="w-8 h-8 cursor-pointer"
            onClick={() => setSelect([])}
          />
          <JTImage
            src={getImageUrl("bag/gift.png")}
            alt="btn1"
            className="w-[5.75rem] h-[2.375rem] cursor-pointer"
            onClick={gift}
          />
          <JTImage
            src={getImageUrl("bag/btn1.png")}
            alt="btn1"
            className="w-[5.75rem] h-[2.375rem] cursor-pointer"
            onClick={withdraw}
          />
          <JTImage
            src={getImageUrl("bag/btn2.png")}
            alt="btn2"
            className="w-[5.75rem] h-[2.375rem] cursor-pointer"
            onClick={breakBox}
          />
        </JTImage>
      </div>
    </div>
  );
};
export default Page;
