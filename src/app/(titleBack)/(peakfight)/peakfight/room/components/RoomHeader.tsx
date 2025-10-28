"use client";
import JTImage from "~/src/app/components/JTImage";
import HeaderBg from "@/assets/peakfight/room/headerBg.png";
import HeaderBg2 from "@/assets/peakfight/room/headerBg2.png";
import useRoomDetail from "../../../hooks/useRoomDetail";
import { RoomDetailType, RoundItemType } from "../../../server/type";
import BoxBg from "@/assets/peakfight/create/boxBg.png";
import BoxBg2 from "@/assets/peakfight/create/boxBg2.png";
import TitleBg from "@/assets/peakfight/create/titleBg.png";
import TitleBg2 from "@/assets/peakfight/create/titleBg2.png";
import GoldIcon from "@/assets/header/icon2.png";
import Image from "next/image";
import Bg from "@/assets/peakfight/create/bg.png";
import React, { useRef, useEffect } from "react";
import JTCSImage from "~/src/app/components/JTCSImage";
import { showMoreBoxModal } from "~/src/app/components/MoreBoxModal";

export const HeaderItem = ({
  data,
  type,
  active,
  kind,
}: {
  data: RoundItemType;
  type: string;
  active: boolean;
  kind: number;
}) => {
  return (
    <JTImage
      src={type === "1" ?  BoxBg : BoxBg2}
      alt="boxBg"
      className="w-[4.25rem] h-[4.25rem] flex-shrink-0"
      imageClassName="w-[4.25rem] h-[4.25rem]"
      childrenClassName="flex items-center justify-center"
    >
      <div
        className={`w-[3.0625rem] h-[3.4375rem] px-1 flex flex-col items-center justify-center  duration-300 rounded-lg overflow-hidden`}
        style={{
          boxShadow: `${
            active
              ? `0 0 25px 5px ${
                  type === "1" ? "rgba(255,129,50,1)" : "rgba(174,255,255,1)"
                }`
              : ""
          } `,
        }}
      >
        <JTImage
          src={Bg}
          alt="Bg"
          className="w-full h-[2.375rem]"
          childrenClassName="flex items-center justify-center"
        >
          <JTCSImage
            src={process.env.NEXT_PUBLIC_ADMIN_URL + data.case.cover}
            width={1920}
            height={1080}
            className="w-[60%] h-auto"
            alt=""
            sizes="100vw"
          />
        </JTImage>
        <JTImage
          src={type === "1" ? TitleBg : TitleBg2}
          alt="boxBg"
          className="w-full h-[1.8125rem]"
          childrenClassName="flex items-center justify-center text-[0.625rem] text-money gap-px"
        >
          <JTImage
            src={GoldIcon}
            alt="money"
            className="w-[0.75rem] h-[0.8125rem] scale-75"
          />
          {kind === 2 ? data.case.turbo_price : kind === 3 ? data.case.fly_price : data.case.price}
        </JTImage>
      </div>
    </JTImage>
  );
};

const RoomHeader = ({ data, currentRoundIndex }: { data: RoomDetailType, currentRoundIndex: number }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (
      itemRefs.current[currentRoundIndex] &&
      containerRef.current
    ) {
      itemRefs.current[currentRoundIndex].scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [currentRoundIndex]);

  if (data)
    return (
      <>
        <JTImage
          src={data.bet_kind === 1 ? HeaderBg : HeaderBg2}
          alt="headerBg"
          className="w-full h-[8.625rem]"
          childrenClassName="flex flex-col items-center "
        >
          <div
            className="w-full  grid grid-cols-3 py-1.5 px-2.5 items-center"
            style={{ color: data.bet_kind === 1 ? "#FFD95B" : "#AEFFFF" }}
          >
            <span>回合{data.rounds?.length ?? 0}</span>
           
            <span className="text-xl text-center">
              {data.bet_kind === 1 ? "欧皇" : "非酋"}
              {data.price}
            </span>
            <span className="text-right">ID:{data.short_id}</span>
          </div>
          <div  className="w-[calc(100%-2rem)] flex items-center gap-3 overflow-y-auto pt-1 no-scrollbar" ref={containerRef} style={{ overflowX: "auto", whiteSpace: "nowrap" }}>
            {data.rounds?.map((item: RoundItemType, index: number) => (
              <div
                key={item.id}
                ref={el => {
                  itemRefs.current[index] = el;
                }}
                style={{ display: "inline-block" }}
                onClick={() => {
                  showMoreBoxModal(item.case.key,data.kind.toString());
                }}
              >
                <HeaderItem
                  data={item}
                  type={data.bet_kind === 1 ? "1" : "2"}
                  active={currentRoundIndex === index}
                  kind={data.kind}
                />
              </div>
            ))}
          </div>
        </JTImage>
      </>
    );
};
export default RoomHeader;
