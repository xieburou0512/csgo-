"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import HeaderBg from "@/assets/header/headerBg.png";
import BackLefg from "@/assets/header/backLeft.png";
import BaseIcon from "../BaseIcon";
import BackLeft from "@/assets/icons/back.png";
import RightMain from "../Header/components/RightMain";
import useUserInfo from "../../hooks/user/useUserInfo";
import JTImage from "../JTImage";
import JTCSImage from "../JTCSImage";

type Props = {
  title: string;
  onBack?: () => void;
};

const HeaderBack = ({ title = "返回", onBack }: Props) => {
  const router = useRouter();
  const { userInfo, isLoggedIn } = useUserInfo();
  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      router.back();
    }
  };

  return (
    <div className="relative flex h-[3.875rem] w-full items-center justify-between">
      <JTCSImage src={HeaderBg} alt="headerBg" className="absolute inset-0" width={1920} height={1080}  sizes="100vw"/>
      <div
        className="relative z-10 flex cursor-pointer items-center gap-2 ml-2.5"
        onClick={handleBack}
      >
        <div className="relative flex h-[2.5rem] w-[8.3125rem]  items-center pr-4  ">
          <JTCSImage src={BackLefg} alt="backLeft" width={1920} height={1080} className="w-full absolute inset-0"   sizes="100vw"/>
          <div className="flex items-center gap-2 pl-2">
            <JTImage src={BackLeft} alt="backLeft" width={1920} height={1080} className="w-[1.75rem] h-[1.75rem]"   sizes="100vw"/>
            <span className="relative whitespace-nowrap text-sm font-black text-[#AEB5BA] ">
              {title}
            </span>
          </div>
        </div>
      </div>
      {isLoggedIn && userInfo && <RightMain />}
    </div>
  );
};

export default HeaderBack;
