"use client";

import JTImage from "@/app/components/JTImage";
import { useState } from "react";
import getImageUrl from "~/src/utils/image";
interface BagHeaderProps {
  onOrderChange: (order: string) => void;
  order: string;
}

const tabList = [
  {
    name: "时间排序",
    value: "-create_time",
  },
  {
    name: "价格升序",
    value: "amount",
  },
  {
    name: "价格降序",
    value: "-amount",
  },
];
const BagHeader = ({
  onOrderChange,
  order,
}: BagHeaderProps) => {

  return (
      <JTImage
        className="flex  h-[3.75rem] w-full justify-between items-center"
        alt="bagHeader"
        childrenClassName="flex w-full h-full items-center justify-center gap-2"
        src={getImageUrl("bag/header.png")}
      >
        {tabList.map((item, index) => (
          <JTImage
            key={item.value}
            src={item.value === order ? getImageUrl("bag/btnActive.png") : getImageUrl("bag/btn.png")}
            alt={item.name}
            className="w-[5.625rem] h-[1.75rem] cursor-pointer"
            childrenClassName="flex justify-center items-center"
            onClick={() => {
              onOrderChange(item.value);
            }}
          >
            <span
              className={`${
                item.value === order ? "text-[#22242487]" : "text-[#FFFFFF4D]"
              }`}
            >
              {item.name}
            </span>
          </JTImage>
        ))}
      </JTImage>
  );
};
export default BagHeader;
