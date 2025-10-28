"use client";
import JTImage from "~/src/app/components/JTImage";
import useRollRoomDetail from "../hooks/useRollRoomDetail";
import LayeredImage from "~/src/app/components/LayeredImage";
import UserBg from "@/assets/roll/list/userBg.png";
import { formatDate, formatNumber } from "~/src/utils/format";
import { useMemo, useRef, useEffect, useState } from "react";
import RoleCouwn from "../components/RoleCouwn";
import useRollRoomBoxs from "../hooks/useRollRoomBoxs";
import Box from "../../openBox/components/Box";
import { useScroll } from "ahooks";
import ItemPrice from "@/assets/roll/detail/gold.png";
import RoleFooter from "../components/RoleFooter";
import useRollRoomUser from "../hooks/useRollRoomUser";
import useRollRoomVictory from "../hooks/useRollRoomVictory";
import { postRollRoomJoin } from "../server/api";
import { toast } from "~/src/app/components/BaseToast";
import { useParams } from "next/navigation";
import getImageUrl from "~/src/utils/image";
const RollPage = () => {
  const { data, mutate } = useRollRoomDetail();
  const { data: list, isLoading, hasMore, loadMore } = useRollRoomBoxs();
  const { data: list2, isLoading: isLoading2 } = useRollRoomVictory();
  const { mutate: mutateUser } = useRollRoomUser();
  const scrollRef = useRef<HTMLDivElement>(null);
  const scroll = useScroll(scrollRef);
  const [isShow, setIsShow] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const { uid } = useParams();
  const color = useMemo(() => {
    if (data?.official === 1) {
      return "#A4FCFF";
    } else {
      return "#FFD9A4";
    }
  }, [data]);

  useEffect(() => {
    if (list && list.length > 0 && !isInitialized) {
      setIsInitialized(true);
    }
  }, [list, isInitialized]);

  useEffect(() => {
    if (!scroll || !scrollRef.current || !isInitialized) return;

    const { top } = scroll;
    const scrollElement = scrollRef.current;
    const { scrollHeight, clientHeight } = scrollElement;

    if (
      scrollHeight > clientHeight &&
      scrollHeight - (top + clientHeight) < 100 &&
      hasMore &&
      !isLoading
    ) {
      loadMore();
    }
  }, [scroll, hasMore, isLoading, loadMore, isInitialized]);
  const joinRoom =  async() => {
    try {
      const res = await postRollRoomJoin(uid as string);
      if (res.code === 0) {
        toast.success("加入成功", {
          id: "joinRoom",
        });
        mutate(); 
        mutateUser();
      }
    } catch (error: any) {
      toast.error(error.message || "加入失败", {
        id: "joinRoom",
      });
    }
  };

  if (data)
    return (
      <div
        ref={scrollRef}
        className="w-full h-[calc(var(--vh,1vh)*100-4.125rem)] overflow-y-auto no-scrollbar flex flex-col items-center px-2 gap-5 text-white"
      >
        <JTImage
          src={data.official === 2 ? getImageUrl('roll/detail/headerBg.png') : getImageUrl('roll/detail/headerBg2.png')}
          alt="headerBg"
          className="w-full h-[7rem]"
          childrenClassName="px-[1.875rem] py-4"
        >
          <div className="flex items-center gap-2">
            <LayeredImage
              bg={UserBg}
              alt={"User"}
              width={"2.25rem"}
              borderWidth="0.125rem"
              avatar={data.user.profile.headicon}
            />
            <div className="flex flex-col leading-5">
              <span>{data.name}</span>
              <span>{data.user.nick_name}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 font-stencil justify-between text-xs mt-2.5 h-[1.875rem]">
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1">
                <JTImage
                  src={data.official === 1 ? getImageUrl('roll/list/user2.png') : getImageUrl('roll/list/user.png')}
                  alt="user"
                  className="w-[1.3125rem] h-4"
                />
                {data.joiners_count}
              </span>
              <span className="text-money flex items-center gap-1">
                <JTImage
                  src={getImageUrl('header/icon2.png')}
                  alt="money"
                  className="w-4 h-[1.125rem]"
                />
                {formatNumber(data.total_amount)}
              </span>
            </div>
            {data.state !== 11 && !data.is_joiner && (
              <JTImage
                src={getImageUrl('roll/detail/btn.png')}
                alt="btn"
                className="w-[5.5rem] h-[1.875rem] cursor-pointer"
                onClick={joinRoom}
              />
            )}
            {data.is_joiner && (
              <JTImage
                src={getImageUrl('roll/detail/btnActive.png')}
                alt="btn"
                className="w-[5.5rem] h-[1.875rem]"
              />
            )}
          </div>
        </JTImage>
        <JTImage
          src={data.official === 2 ? getImageUrl('roll/detail/message.png') : getImageUrl('roll/detail/message2.png')}
          alt="message"
          className="w-full h-[4.3125rem] shrink-0"
          childrenClassName="flex items-center px-4 gap-2"
        >
          <span className="text-xl">活动时间</span>
          <span className="flex flex-col text-xs leading-4">
            <span className="">{formatDate(data.begin_ts)}</span>
            <span>至</span>
            <span className="">{formatDate(data.due_ts)}</span>
          </span>
        </JTImage>
        {data.desc && (
          <JTImage
            src={data.official === 2 ? getImageUrl('roll/detail/message.png') : getImageUrl('roll/detail/message2.png')}
            alt="message"
            className="w-full h-[4.3125rem] shrink-0"
            childrenClassName="flex items-center px-4 gap-2"
          >
            <span className="text-xl flex-shrink-0">活动介绍</span>
            <span className="flex flex-col text-xs leading-4">{data.desc}</span>
          </JTImage>
        )}
        <RoleCouwn
          official={data.official}
          date={data.due_ts}
          state={data.state}
          is_joiner={data.is_joiner}
        />
        {data.state === 11 ? (
          <div className="flex flex-wrap gap-2 text-white gap-y-6">
            {list2?.map((item, index) => {
              if (item.win_items[0] && item.win_items[0].item_type === 1) {
                return (
                  <Box
                    key={index}
                    level={
                      item.win_items[0].package?.item_info.custom_rarity ||
                      "e4ae39"
                    }
                    className=" w-[7.125rem] h-[7.6875rem]"
                    weapon={
                      item.win_items[0].package?.item_info.icon_url ||
                      ItemPrice.src
                    }
                    name={
                      item.win_items[0].package?.item_info.market_name_cn ||
                      "JT币"
                    }
                    price={item.win_items[0].package?.price || item?.balance}
                    id={index}
                    type={2}
                    victory={item.user.nick_name}
                    active={true}
                  />
                );
              }
              if (item.win_items[0] && item.win_items[0].item_type === 2) {
              return (
                <Box
                  key={index}
                  level={"e4ae39"}
                  className=" w-[7.125rem] h-[7.6875rem]"
                  weapon={ItemPrice.src}
                  name={"JT币"}
                  price={item.win_items[0].balance}
                  id={index}
                  victory={item.user.nick_name}
                  type={2}
                  active={true}
                />
              );
            }
            return null;
            })}
          </div>
        ) : (
          <div className="flex flex-wrap gap-2 text-white gap-y-6">
            {list?.map((item, index) => {
              if (item.package)
                return (
                  <Box
                    key={index}
                    level={item.package.item_info.custom_rarity}
                    className=" w-[7.125rem] h-[7.6875rem]"
                    weapon={item.package.item_info.icon_url}
                    name={item.package.item_info.market_name_cn}
                    price={item.package.price}
                    id={index}
                    type={2}
                    active={true}
                  />
                );
              return (
                <Box
                  key={index}
                  level="e4ae39"
                  className=" w-[7.125rem] h-[7.6875rem]"
                  weapon={ItemPrice.src}
                  name={"JT币"}
                  price={item?.balance}
                  id={index}
                  type={2}
                  active={true}
                />
              );
            })}
          </div>
        )}

        <RoleFooter
          official={data.official}
          joiners_count={data.joiners_count}
          isShow={isShow}
          setIsShow={setIsShow}
        />
        {/* 加载状态 */}
        {isLoading && (
          <div className="w-full text-center py-4 text-gray-400">加载中...</div>
        )}

        {/* 没有更多数据时显示 */}
        {!hasMore && list && list.length > 0 && (
          <div className="w-full text-center py-4 text-gray-400">
            没有更多数据了
          </div>
        )}
      </div>
    );
};
export default RollPage;
