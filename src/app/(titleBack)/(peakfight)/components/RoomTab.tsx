"use client";
import JTImage from "~/src/app/components/JTImage";
import React, { useState } from "react";
import { peakTab } from "../config";
import getImageUrl from "~/src/utils/image";

interface PeakBtnProps {
  text: string;
  src: string;
  activeSrc: string;
  active: boolean;
  onClick: () => void;
  color: string;
  className?: string;
  colorN?: string;
}

export const PeakBtn = ({
  text,
  src,
  activeSrc,
  active,
  onClick,
  color,
  className,
  colorN = "#545454",
}: PeakBtnProps) => {
  return (
    <JTImage
      src={active ? activeSrc : src}
      alt="titleBgs"
      className={` object-cover   ${className}`}
      childrenClassName={`flex flex-col items-center justify-center cursor-pointer`}
      onClick={onClick}
    >
      <span style={{ color: active ? color : colorN }}>{text}</span>
    </JTImage>
  );
};

const TypeTab = [
  {
    text: "等待中",
    id: "0",
    state: "3",
  },
  {
    text: "进行中",
    id: "1",
    state: "5",
  },
  {
    text: "已结束",
    id: "2",
    state: "11",
  },
  {
    text: "我的",
    id: "3",
    state: "99999",
  },
];
const RoomTab = ({
  state,
  setState,
  bet_kind,
  setBetKind,
}: {
  state: "3" | "5" | "11" | "99999";
  setState: React.Dispatch<React.SetStateAction<"3" | "5" | "11" | "99999">>;
  bet_kind: "0" | "1" | "2";
  setBetKind: React.Dispatch<React.SetStateAction<"0" | "1" | "2">>;
}) => {
  const [active, setActive] = useState(0);
  const [typeActive, setTypeActive] = useState("0");

  return (
    <div className=" z-20 h-[9.6875rem] flex flex-col items-center justify-center sticky top-0">
      <JTImage
        src={getImageUrl("peakfight/titleBg.png")}
        alt="titleBg"
        className="w-full h-full object-cover"
        childrenClassName="px-[2.125rem] flex flex-col items-center justify-center gap-2.5"
      >
        <div className="flex items-center gap-3">
          {peakTab.map((item, index) => (
            <PeakBtn
              key={index}
              text={item.text}
              src={item.src}
              activeSrc={item.activeSrc}
              active={active === index}
              onClick={() => {
                setActive(index);
                setBetKind(item.id as "0" | "1" | "2");
              }}
              color={item.color}
              className={"w-[5.875rem] h-[2.625rem] text-sm"}
            />
          ))}
        </div>
        <div className="flex items-center gap-1">
          {TypeTab.map((item, index) => (
            <PeakBtn
              key={index}
              text={item.text}
              src={getImageUrl("peakfight/btn2.png")}
              activeSrc={getImageUrl("peakfight/btn2Active.png")}
              active={typeActive === item.id}
              onClick={() => {
                setTypeActive(item.id);
                setState(item.state as "3" | "5" | "11");
              }}
              color={peakTab[active].color}
              className={"w-[3.75rem] aspect-[51/34] text-xs pb-1"}
            />
          ))}
        </div>
      </JTImage>
    </div>
  );
};
export default RoomTab;
