import { useState } from "react";
import JTImage from "~/src/app/components/JTImage";
import BaseSelect from "~/src/app/components/BaseSelect";
import useBoxRecent from "../hooks/useBoxRecent";
import { toast } from "~/src/app/components/BaseToast";
import getImageUrl from "~/src/utils/image";
const SwitchList = [
  {
    name: "查看武器",
    type: "1",
  },
  {
    name: "掉落记录",
    type: "2",
  },
];

const SelectList = [
  {
    name: "全部",
    value: 0,
    id: 1,
  },
  {
    name: "金",
    value: 1,
    id: 2,
  },
  {
    name: "红",
    value: 1,
    id: 3,
  },
  {
    name: "紫",
    value: 1,
    id: 4,
  },
  {
    name: "蓝",
    value: 1,
    id: 5,
  },
];

const BoxMoreTitle = ({
  active,
  onActiveChange,
  onSelectChange,
  selectValue,
}: {
  active: string;
  onActiveChange: (type: string) => void;
  onSelectChange: (value: number) => void;
  selectValue: number;
}) => {
  return (
    <div className="w-full flex items-center h-[12vh] justify-between text-white">
      <div className="flex gap-2">
        {SwitchList.map((item,index) => {
          return (
            <JTImage
              src={active === item.type ? getImageUrl("switch/switch_active.png") : getImageUrl("switch/switch.png")}
              alt="switch"
              key={index}
              className="w-[4.25rem] h-[2.25rem] cursor-pointer"
              childrenClassName="w-full flex justify-center items-center text-xs"
              onClick={() => {
                onActiveChange(item.type)}}
            >
              <span
                className={` ${
                  active === item.type ? "text-[#7DDEF6]" : "text-[#ADADAD]"
                }`}
              >
                {item.name}
              </span>
            </JTImage>
          );
        })}
      </div>
      {/* <BaseSelect
        options={SelectList}
        onChange={(value) => {
          onSelectChange(value);
        }}
        value={selectValue}
      /> */}
    </div>
  );
};
export default BoxMoreTitle;
