import React from "react";
import JTImage from "~/src/app/components/JTImage";
import LayeredImage from "~/src/app/components/LayeredImage";
import { BetItemType, RoundItemType, RoomItemType } from "../server/type";
import Link from "next/link";
import { peakTab } from "../config";
import getImageUrl from "~/src/utils/image";
import JTCSImage from "~/src/app/components/JTCSImage";
import Kind1 from "@/assets/peakfight/kind1.png";
import Kind2 from "@/assets/peakfight/kind2.png";
import Kind3 from "@/assets/peakfight/kind3.png";
import UserAvatar from "~/src/app/components/UserAvatar";
interface RoomItemProps {
  type: number;
  id: string;
  price: number;
  bets: BetItemType[];
  rounds: RoundItemType[];
  short_id: string;
  max_joiner: number;
  kind: number;
}

const RoomItem = ({
  type,
  id,
  bets,
  price,
  rounds,
  short_id,
  max_joiner,
  kind,
}: RoomItemProps) => {
  return (
    <Link href={`/peakfight/room/${short_id}`}>
      <div className=" relative flex flex-col items-center cursor-pointer">
        <JTImage
          src={
            type === 1
              ? getImageUrl("peakfight/room/roomBg.png")
              : getImageUrl("peakfight/room/roomBg2.png")
          }
          alt="roomBg"
          className="w-[10.75rem] h-[8.8125rem] "
          childrenClassName="pt-[0.9375rem] flex flex-col items-center"
        >
          <div className=" absolute top-0 right-0 z-10">
            {kind === 2 ? (
              <JTCSImage
                src={Kind2}
                alt="turbo"
                className="w-[1.625rem] h-[1.625rem] "
              />
            ) : kind === 3 ? (
              <JTCSImage
                src={Kind3}
                alt="fly"
                className="w-[1.625rem] h-[1.625rem] "
              />
            ) : (
              <JTCSImage
                src={Kind1}
                alt="turbo"
                className="w-[1.625rem] h-[1.625rem] "
              />
            )}
          </div>

          <div className="w-[7.375rem] h-[3.125rem]  mx-[1.6875rem] flex flex-col justify-between text-xs items-center pt-1.5 pb-2 ">
            <span style={{ color: peakTab[Number(type)].color }}>
              {bets[0].user.nick_name}
            </span>
            <div className=" flex items-center justify-center gap-1">
              {Array.from({ length: max_joiner }).map((item, index) => (
                
                <LayeredImage
                  bg={getImageUrl("header/user.png")}
                  key={index}
                  avatar={
                    bets[index]?.user.profile.headicon ||
                    getImageUrl("peakfight/room/add.png")
                  }
                  width="1.25rem"
                  borderWidth="0.25rem"
                  className=""
                  alt="user"
                />
              ))}
              {/* {Array.from({ length: max_joiner }).map((item, index) => (
                <UserAvatar
                  avatarUrl={bets[index]?.user.profile.headicon}
                  vipUrl={
                    bets[index]?.user.viplevel_brand_border === ""
                      ? getImageUrl("header/user.png")
                      : bets[index]?.user.viplevel_brand_border
                  }
                  width="1.25rem"
                  vipWidth="1.625rem"
                />
              ))} */}
            </div>
          </div>
          <div className="flex items-center no-scrollbar gap-1 w-[8.5625rem] pt-1 overflow-y-auto">
            {rounds.map((item, index) => (
              <JTImage
                src={getImageUrl("peakfight/room/boxBg.png")}
                key={index}
                alt="boxBg"
                className="w-[2.1875rem] aspect-[1/1] shrink-0"
                childrenClassName="relative flex items-center justify-center"
              >
                {index === 0 && (
                  <div className="absolute top-0 left-0 z-10">
                    <JTImage
                      src={getImageUrl("peakfight/room/boxNum.png")}
                      alt="boxNum"
                      className="w-6 h-3"
                      childrenClassName="text-[0.625rem] flex items-center justify-center"
                    >
                      {rounds?.length}
                    </JTImage>
                  </div>
                )}
                <img
                  src={process.env.NEXT_PUBLIC_ADMIN_URL + item.case.cover}
                  alt="boxBg"
                  className="w-[1.625rem] h-[1.4375rem] "
                />
                <div className=" absolute bottom-0 right-0 text-[0.625rem] leading-3">
                  {kind === 2
                    ? item.case.turbo_price
                    : kind === 3
                    ? item.case.fly_price
                    : item.case.price}
                </div>
              </JTImage>
            ))}
          </div>
        </JTImage>
        <JTImage
          src={
            type === 1
              ? getImageUrl("peakfight/room/price.png")
              : getImageUrl("peakfight/room/price2.png")
          }
          alt="price"
          className="w-[3.5rem] h-[2.125rem] absolute bottom-0 -translate-y-[90%]"
          childrenClassName="text-xs flex items-center justify-center"
        >
          <div className="flex items-center justify-center"> {price}</div>
        </JTImage>
      </div>
    </Link>
  );
};

const RoomList = ({
  data,
  isLoading,
  hasMore,
  handleScroll,
}: {
  data: RoomItemType[] | null | undefined;
  isLoading: boolean;
  hasMore: boolean;
  handleScroll: (e: React.UIEvent<HTMLDivElement>) => void;
}) => {
  if (isLoading && (!data || data.length === 0)) {
    return (
      <div className="grid grid-cols-2 relative pt-3 pb-20">
        <div className="col-span-2 flex items-center justify-center h-40">
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-3 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
            <div className="text-purple-500 text-sm">加载中...</div>
          </div>
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="grid grid-cols-2 relative pt-3 pb-20">
        <div className="col-span-2 flex flex-col items-center justify-center h-40 gap-2">
          <div className="text-white/40 text-sm">暂无房间</div>
          <div className="text-white/30 text-xs">快去创建一个房间吧！</div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="room-list-container grid grid-cols-2 relative pt-3 h-[calc(var(--vh,1vh)*100-18.1875rem)] overflow-y-auto"
      onScroll={handleScroll}
    >
      {data.map((item, index) => (
        <RoomItem
          key={`${item.uid}-${index}`}
          type={item.bet_kind}
          bets={item.bets}
          id={item.uid}
          price={item.price}
          rounds={item.rounds}
          short_id={item.short_id}
          max_joiner={item.max_joiner}
          kind={Number(item.kind)}
        />
      ))}

      {/* 加载更多指示器 */}
      {isLoading && data.length > 0 && (
        <div className="col-span-2 flex items-center justify-center py-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
            <span className="text-purple-500 text-sm">加载更多...</span>
          </div>
        </div>
      )}

      {/* 没有更多数据指示器 */}
      {!hasMore && data.length > 0 && (
        <div className="col-span-2 flex items-center justify-center py-4">
          <span className="text-white/40 text-sm">没有更多数据了</span>
        </div>
      )}
    </div>
  );
};
export default RoomList;
