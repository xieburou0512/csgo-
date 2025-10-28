"use client";
import Image, { StaticImageData } from "next/image";
import JTImage from "~/src/app/components/JTImage";
import { settingConfig, SettingConfigItem } from "../config";

import { useUserLogin } from "@/app/hooks/user/useUserLogin";
import { useRouter } from "next/navigation";
import useUserInfo from "~/src/app/hooks/user/useUserInfo";

import getImageUrl from "~/src/utils/image";
import { toast } from "~/src/app/components/BaseToast";
import JTCSImage from "~/src/app/components/JTCSImage";
const Setting = () => {
  const { logout } = useUserLogin();
  const { userInfo } = useUserInfo();
  const router = useRouter();
  const handleLogoutBtn = () => {
    logout();
    router.push("/");
  };
  const handleClick = (item: SettingConfigItem) => {
    if(userInfo?.profile.real_name&&item.id===5) return toast.error("无需重复认证！", { id: "real_name_error" });
    if (item.type === "url") {
      router.push(item.path);
    }
  };
  const ImgSrc = (id: number, icon: string) => {
    if (id === 6 && userInfo?.profile.tradeurl) return getImageUrl("profile/icon5Active.png");
    if (id === 5 && userInfo?.profile.real_name) return getImageUrl("profile/icon4Active.png");
    return icon;
  };
  return (
    <div className="flex gap-2 flex-col ">
      <div className="flex items-center gap-2 text-[#D9FBFF] text-xl font-bold">
        <JTCSImage
          src={getImageUrl("profile/settingLogo.png")}
          width={40}
          height={40}
          unoptimized={true}
          className="w-[1.25rem] h-auto"
          alt="setting"
          sizes="100vw"
        />
        <div>个人设置</div>
      </div>
      <JTImage
        src={getImageUrl("profile/settingBg.png")}
        alt="setting"
        className="w-full min-h-[15.9375rem]"
        sizes="100vw"
    
      >
        <div className=" grid grid-cols-4 gap-4 py-10 px-6">
          {settingConfig.map((item, index) => (
            <div
              className="flex flex-col text-xs items-center font-bold relative text-[#BDBDBD]"
              key={index}
              onClick={() => handleClick(item)}
            >
              <JTImage
                src={getImageUrl("profile/item.png")}
                alt="item"
                className="w-[4.625rem] h-[4.375rem] cursor-pointer"
              >
                <div className="flex items-center justify-center w-full h-full">
                  <JTCSImage
                    src={ImgSrc(item.id, item.icon)}
                    className="h-[2.625rem] w-auto"
                    alt="icon"
                    sizes="100vw"
                    width={1920}
                    height={1080}
                    unoptimized={true}
                  />
                </div>
              </JTImage>
              <div>{item.name}</div>
            </div>
          ))}
        </div>
      </JTImage>
      <div className="flex flex-col items-center justify-center gap-2">
        <JTImage
          src={getImageUrl("profile/exit.png")}
          alt="exit"
          className="w-[10.8125rem] h-[3.875rem] cursor-pointer"
          onClick={handleLogoutBtn}
          sizes="100vw"
       
        />
        <JTCSImage
          src={getImageUrl("logoBig.png")}
          alt="logo"
          className="w-[5rem] h-auto"
          sizes="100vw"
          width={1920}
          height={1080}
          unoptimized={true}
        />
      </div>
    </div>
  );
};
export default Setting;
