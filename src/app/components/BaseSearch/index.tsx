"use client";
import BaseInput from "../BaseInput";
import Search_LeftPng from "@/assets/baseSearch/search_left.png";
import Search_RightPng from "@/assets/baseSearch/search_right.png";
import JTImage from "../JTImage";

interface BaseSearchProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
  placeholder?: string;
}

const BaseSearch = ({
  value,
  onChange,
  onSearch,
  placeholder = "请输入房间名",
}: BaseSearchProps) => {
  return (
    <div className="flex items-center justify-center">
      <BaseInput
        bgImage={Search_LeftPng.src}
        containerClassName="w-[7.125rem] h-[2.5625rem] px-1"
        placeholder={placeholder}
        type="text"
        value={value}
        className="text-white text-xs"
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            onSearch();
          }
        }}
        onChange={(e) => onChange(e.target.value)}
      />
      <JTImage
        src={Search_RightPng}
        alt="search_right"
        className="w-[2.1875rem] h-[2.5625rem] cursor-pointer"
        onClick={onSearch}
      />
    </div>
  );
};

export default BaseSearch;
