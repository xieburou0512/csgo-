"use client";
import Btn from "@/assets/recharge/btn.png";
import BtnActive from "@/assets/recharge/btnActive.png";
import { useEffect, useMemo, useState } from "react";
import JTImage from "../../components/JTImage";
import useRecharge from "./hooks/useRecharge";
import UserRecharge from "./components/UserRecharge";
import { useRouter } from "next/navigation";
import { showCDKRechargeModal } from "./components/CDKRechargeModal";
const rechargeList = [
  {
    id: 1,
    name: "充值",
  },
  {
    id: 2,
    name: "CDKEY",
  },
  {
    id: 3,
    name: "充值记录",
  },
];
const Recharge = () => {
  const [pageActive, setPageActive] = useState(1);
  const router = useRouter();
  useEffect(() => {}, [pageActive]);
  return (
    <div className="w-full h-full flex flex-col ">
      <div className="flex w-full  justify-center items-center pt-2 gap-2 pb-5">
        {rechargeList.map((item, key) => (
          <JTImage
            key={key}
            src={pageActive === item.id ? BtnActive : Btn}
            alt={item.name}
            className="flex w-[5.625rem] h-[2.5rem]"
            childrenClassName="flex items-center justify-center text-white text-sm font-bold cursor-pointer"
            onClick={() => {
              if (item.id === 3) {
                router.push("/rechargeRecord");
              } else if (item.id === 2) {
                showCDKRechargeModal();
              } else {
                setPageActive(item.id);
              }
            }}
          >
            <span
              className={`${
                pageActive === item.id ? "text-white" : "text-[#4C4C4C]"
              }`}
            >
              {item.name}
            </span>
          </JTImage>
        ))}
      </div>
      {pageActive === 1 && (
        <div className="w-full h-full flex flex-col items-center ">
          <UserRecharge />
        </div>
      )}
    </div>
  );
};

export default Recharge;
