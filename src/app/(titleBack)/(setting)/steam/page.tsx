"use client";
import Image from "next/image";
import BaseInput from "../../../components/BaseInput";
import { useEffect, useState } from "react";
import { editUserSteamPost } from "../server";
import { toast } from "~/src/app/components/BaseToast";
import { useRouter } from "next/navigation";
import JTImage from "~/src/app/components/JTImage";
import useUserInfo from "~/src/app/hooks/user/useUserInfo";
import getImageUrl from "~/src/utils/image";
const Steam = () => {
  const [user, setUser] = useState({
    steam: "",
    steam2: "",
    steam3: "",
  });
  const [showSteamOptions, setShowSteamOptions] = useState(false);
  const { userInfo } = useUserInfo();
  const router = useRouter();
  useEffect(() => {
    if (userInfo && userInfo.profile.tradeurl) {
      try {
        const url = JSON.parse(userInfo.profile.tradeurl);
        
        // 确保 url 是一个数组
        if (Array.isArray(url)) {
          setUser({
            steam: url[0] || "",
            steam2: url[1] || "",
            steam3: url[2] || "",
          });
        } else {
          // 如果不是数组，重置为空值
          setUser({
            steam: "",
            steam2: "",
            steam3: "",
          });
        }
      } catch (error) {
        // JSON 解析失败时，重置为空值
        setUser({
          steam: "",
          steam2: "",
          steam3: "",
        });
      }
    }
  }, [userInfo]);
  const handleLinkClick = () => {
    const isMobile =
      /android|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(
        navigator.userAgent.toLowerCase()
      );
    if (isMobile) {
      openInBrowser();
    } else {
      setShowSteamOptions(true);
    }
  };

  const openInSteamClient = () => {
    const steamUrl =
      "steam://openurl/https://steamcommunity.com/my/tradeoffers/privacy#trade_offer_access_url";
    window.open(steamUrl);
    setShowSteamOptions(false);
  };

  const openInBrowser = () => {
    const webUrl =
      "https://steamcommunity.com/my/tradeoffers/privacy#trade_offer_access_url";
    const isMobile =
      /android|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(
        navigator.userAgent.toLowerCase()
      );

    if (isMobile) {
      window.open(webUrl, "_blank");
    } else {
      const width = 800;
      const height = 600;
      const left = 0;
      const top = 0;
      window.open(
        webUrl,
        "_blank",
        `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`
      );
    }
    setShowSteamOptions(false);
  };

  const handleSubmit = async () => {
    let urls = [];
    if (user.steam) {
      urls.push(user.steam);
    }
    if (user.steam2) {
      urls.push(user.steam2);
    }
    if (user.steam3) {
      urls.push(user.steam3);
    }
    if (urls.length === 0) {
      toast.error("请输入Steam链接");
      return;
    }
    try {
      const res = await editUserSteamPost({
        url: JSON.stringify(urls),
      });
      if (res.code === 0) {
        toast.success("绑定成功");
        router.back();
      }
    } catch (error: any) {
      toast.error(error.message || "绑定失败");
    }
  };
  return (
    <div className="min-h-[31.25rem] flex flex-col items-center relative  gap-5">
      <span className="  text-[#A5B1BA] text-2xl mt-20">绑定Steam链接</span>
      <div className="flex items-center gap-2">
        <span className="text-[#A5B1BA] text-sm">Steam主号</span>
        <BaseInput
          bgImage={getImageUrl("baseModal/input.png")}
          containerClassName="w-[13.75rem] h-[3.125rem] text-[0.625rem]"
          placeholder="输入Steam链接（必填）"
          type="text"
          value={user.steam}
          onChange={(e) => setUser({ ...user, steam: e.target.value })}
        />
      </div>

      <div className="flex items-center gap-2">
        <span className="text-[#A5B1BA] text-sm">Steam副一</span>
        <BaseInput
          bgImage={getImageUrl("baseModal/input.png")}
          containerClassName="w-[13.75rem] h-[3.125rem] text-[0.625rem]"
          placeholder="输入Steam链接（选填）"
          type="text"
          value={user.steam2}
          onChange={(e) => setUser({ ...user, steam2: e.target.value })}
        />
      </div>
      <div className="flex items-center gap-2">
        <span className="text-[#A5B1BA] text-sm">Steam副二</span>
        <BaseInput
          bgImage={getImageUrl("baseModal/input.png")}
          containerClassName="w-[13.75rem] h-[3.125rem] text-[0.625rem]"
          placeholder="输入Steam链接（选填）"
          type="text"
          value={user.steam3}
          onChange={(e) => setUser({ ...user, steam3: e.target.value })}
        />
      </div>
      <div className="flex flex-col items-center">
        <span
          className="text-[#A5B1BA] text-sm cursor-pointer hover:text-[#fff]"
          onClick={handleLinkClick}
        >
          去steam查看我的交易链接
        </span>
        {showSteamOptions && (
          <div className="flex flex-col items-center gap-3 mt-4 text-sm text-[#A5B1BA]">
            <span
              onClick={openInSteamClient}
              className="cursor-pointer hover:text-white hover:underline"
            >
              在 Steam 客户端中打开 (推荐)
            </span>
            <span
              onClick={openInBrowser}
              className="cursor-pointer hover:text-white hover:underline"
            >
              在浏览器中打开
            </span>
          </div>
        )}
      </div>
      <JTImage
          src={getImageUrl("realName/btn.png")}
          alt="btn"
          className="w-[8.625rem] h-[3.375rem] cursor-pointer"
          onClick={handleSubmit}
        />
    </div>
  );
};
export default Steam;
