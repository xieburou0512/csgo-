"use client";
import { useEffect } from "react";
import JTImage from "../JTImage";
import Image from "next/image";
import LayeredImage from "../LayeredImage";

import Logo from "@/assets/logo.png";
import Login from "@/assets/header/login.png";
import HeaderBg from "@/assets/header/headerBg.png";
import User from "@/assets/header/user.png";
import Mock from "@/assets/header/mock.png";
import Name from "@/assets/header/name.png";
import Ids from "@/assets/header/ids.png";

import { showLoginModal } from "../LoginModal";
import { useUserLogin } from "../../hooks/user/useUserLogin";

import RightMain from "./components/RightMain";
import useUserInfo from "../../hooks/user/useUserInfo";
import UserAvatar from "../UserAvatar";
import getImageUrl from "~/src/utils/image";

const Header = () => {
  const { logout } = useUserLogin();
  const { userInfo, isLoggedIn } = useUserInfo();
  useEffect(() => {
    const handleAuthError = () => {
      logout();
    };
    window.addEventListener("auth-error-logout", handleAuthError);
    return () => {
      window.removeEventListener("auth-error-logout", handleAuthError);
    };
  }, [logout]);
  const login = async () => {
    const token = window.localStorage.getItem("token");
    if (token) {
      await logout();
    }
    showLoginModal();
  };
  if (!isLoggedIn && !userInfo)
    return (
      <div className="h-[3.875rem] flex items-center justify-between px-4">
        <JTImage src={Logo.src} className="w-9 h-9" alt="logo" />
        <JTImage
          src={Login.src}
          className="w-[5.5rem] h-[2.5625rem] cursor-pointer"
          alt="login"
          onClick={login}
          width={204}
          height={96}
        ></JTImage>
      </div>
    );
  else
    return (
      <JTImage
        src={HeaderBg.src}
        className="w-full h-[3.875rem] "
        alt="headerBg"
        childrenClassName="flex items-center justify-between"
      >
        <div className="flex items-center flex-1">
          {userInfo && (
            <UserAvatar
              avatarUrl={userInfo.profile.headicon}
              vipUrl={
                userInfo.viplevel_level === 0
                  ? getImageUrl("header/user.png")
                  : userInfo.viplevel_brand_border
              }
              width="2.3125rem"
              vipWidth="3.375rem"
            />
          )}

          <div className="flex flex-col gap-0.5 flex-1  text-[0.625rem] font-bold text-white">
            <JTImage src={Name} className="w-full h-[1.375rem]" alt="name">
              <div className="flex items-center justify-center w-full h-full">
                {userInfo?.nick_name === ""
                  ? "马上就出金"
                  : userInfo?.nick_name}
              </div>
            </JTImage>
            <JTImage src={Ids} className="w-full h-[1.375rem]  " alt="ids">
              <div className="flex items-center justify-center w-full h-full">
                ID {userInfo?.id}
              </div>
            </JTImage>
          </div>
        </div>

        <RightMain />
      </JTImage>
    );
};

export default Header;
