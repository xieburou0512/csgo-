"use client";
import BoxMoreTitle from "./components/BoxMoreTitle";
import BoxMoreList from "./components/BoxMoreList";
import { useState } from "react";
import BoxDataList from "./components/BoxDataList";
const BoxMore = () => {
  const [active, setActive] = useState("1");
  const [selectValue, setSelectValue] = useState(0);

  return (
    <div className="w-full flex flex-col px-8 h-full">
      <BoxMoreTitle
        active={active}
        onActiveChange={setActive}
        selectValue={selectValue}
        onSelectChange={setSelectValue}
      />
      {active === "2" ? <BoxMoreList /> : <BoxDataList />}
    </div>
  );
};
export default BoxMore;
