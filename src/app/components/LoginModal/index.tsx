"use client";
import React, { useState } from "react";
import NiceModal, { useModal } from "@ebay/nice-modal-react";
import Image from "next/image";
import ModalBg from "@/assets/baseModal/modalBg.png";
import TitleBg from "@/assets/baseModal/titleBg.png";
import ModalBgs from "@/assets/baseModal/modalBgs.png";
import Login from "@/assets/baseModal/login.svg";
import Exit from "@/assets/baseModal/exit.png";
import Input_Png from "@/assets/baseModal/input.png";
import Btn_Png from "@/assets/baseModal/btn.png";
import Btn_active_Png from "@/assets/baseModal/btn_active.png";
import Login_Btn from "@/assets/baseModal/login_btn.png";
import Register_Btn from "@/assets/baseModal/register_btn.png";
import Check_Btn from "@/assets/baseModal/check_btn.png";
import JTImage from "../JTImage";
import BaseInput from "../BaseInput";
import { useUserLogin } from "../../hooks/user/useUserLogin";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import JTCodeInput from "../JTCodeInput";
import { toast } from "react-hot-toast";
import getImageUrl from "~/src/utils/image";
import JTCSImage from "../JTCSImage";

const modalVariants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
    transition: {
      duration: 0.2,
      ease: "easeIn",
    },
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};

const LoginModal = NiceModal.create(() => {
  const router = useRouter();
  const modal = useModal();
  const { login, userForm, setUserForm } = useUserLogin();
  const [loginMethod, setLoginMethod] = useState<"password" | "code">(
    "password"
  );

  const validateForm = () => {
    if (!userForm.phone) {
      toast.error("请输入手机号");
      return false;
    }
    const phoneRegex = /^1[3-9]\d{9}$/;
    if (!phoneRegex.test(userForm.phone)) {
      toast.error("请输入有效的手机号");
      return false;
    }
    if (loginMethod === "password" && !userForm.password) {
      toast.error("请输入密码");
      return false;
    }
    if (loginMethod === "code" && !userForm.code) {
      toast.error("请输入验证码");
      return false;
    }
    return true;
  };

  const handleCancel = () => {
    modal.resolve(false);
    modal.hide();
  };

  const handleMaskClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleCancel();
    }
  };
  const UserLogin = async () => {
    if (!validateForm()) return;

    const res = await login();
    if (res) {
      handleCancel();
    }
  };

  if (!modal.visible) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center  bg-black bg-opacity-50"
      onClick={handleMaskClick}
    >
      <motion.div
        className="w-[22.25rem] h-auto px-[1.625rem] relative"
        variants={modalVariants}
        initial="hidden"
        animate="visible"
      >
        <JTCSImage
          src={getImageUrl("baseModal/modalBg.png")}
          alt="modalBg"
          className="w-[calc(100%-2.875rem)] h-full absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          sizes="100vw"
          unoptimized={true}
          width={1920}
          height={1080}
        />
        <div className="w-full h-full absolute  left-0 top-0 z-10">
          <JTCSImage
            src={getImageUrl("baseModal/modalBgs.png")}
            alt="modalBgs"
            width={90}
            height={90}
            className="w-[5.625rem] h-auto absolute left-0 -translate-y-1/3"
            sizes="100vw"
            unoptimized={true}
          />
          <JTCSImage
            src={getImageUrl("baseModal/modalBgs.png")}
            alt="modalBgs"
            width={90}
            height={90}
            className="w-[5.625rem] h-auto absolute right-0 -translate-y-1/3 rotate-90"
            sizes="100vw"
            unoptimized={true}
          />
          <JTCSImage
            src={getImageUrl("baseModal/modalBgs.png")}
            alt="modalBgs"
            width={90}
            height={90}
            className="w-[5.625rem] h-auto absolute left-0 bottom-0 translate-y-1/3 -rotate-90"
            sizes="100vw"
            unoptimized={true}
          />
          <JTCSImage
            src={getImageUrl("baseModal/modalBgs.png")}
            alt="modalBgs"
            width={90}
            height={90}
            className="w-[5.625rem] h-auto absolute right-0 bottom-0 translate-y-1/3 rotate-180"
            sizes="100vw"
            unoptimized={true}
          />
        </div>
        <div className="min-h-[21.9375rem] flex flex-col gap-4 relative  items-center w-full ">
          <div className="relative h-[3.75rem] w-full">
            <JTCSImage src={getImageUrl("baseModal/titleBg.png")} alt="titleBg" width={1920} height={1080} sizes="100vw" unoptimized={true}/>
            <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
              <Login className="w-[4rem]"/>
              <JTCSImage
                src={getImageUrl("baseModal/exit.png")}
                alt="exit"
                onClick={handleMaskClick}
                className="w-9 h-auto absolute right-6 z-10 cursor-pointer"
                sizes="100vw"
                unoptimized={true}
                width={1920}
                height={1080}
              />
            </div>
          </div>
          <div className="flex flex-col gap-4 relative z-20 w-full items-center">
            <BaseInput
              bgImage={getImageUrl("baseModal/input.png")}
              containerClassName="w-[15.125rem] h-[3.125rem]"
              placeholder="请输入账号"
              type="text"
              value={userForm.phone}
              onChange={(e) =>
                setUserForm({ ...userForm, phone: e.target.value })
              }
            />
            {loginMethod === "password" && (
              <BaseInput
                bgImage={getImageUrl("baseModal/input.png")}
                containerClassName="w-[15.125rem] h-[3.125rem]"
                placeholder="请输入密码"
                type="password"
                value={userForm.password}
                onChange={(e) =>
                  setUserForm({ ...userForm, password: e.target.value })
                }
              />
            )}
            {loginMethod === "code" && (
              <JTCodeInput
                value={userForm.code}
                onChange={(e) =>
                  setUserForm({ ...userForm, code: e.target.value })
                }
                className="w-[15.125rem] h-[3.125rem]"
                phone={userForm.phone}
              />
            )}

          </div>
          <div className="flex flex-col gap-1 px-4 relative z-20 w-full items-center">
            
          <div className="relative w-[15.125rem] flex items-center text-[0.625rem] text-white/70 ">
              <JTImage
                src={getImageUrl("baseModal/btn.png")}
                alt="btn"
                className=" h-[1.5rem] w-[1.5rem] mr-3"
                childrenClassName="flex items-center justify-center"
                unoptimized={true}
              >
                <JTCSImage
                  src={getImageUrl("baseModal/btn_active.png")}
                  alt="btn_active"
                  className="w-[0.875rem] h-auto"
                  sizes="100vw"
                  unoptimized={true}
                  width={1920}
                  height={1080}
                />
              </JTImage>
              <span> 确认已年满18周岁。</span>
              <span className="underline">用户协议</span>
              <span>和</span>
              <span className="underline">隐私政策</span>。
            </div>
            <JTImage
              src={getImageUrl("baseModal/login_btn.png")}
              alt="login_btn"
              className="w-[7.875rem] h-[2.75rem] cursor-pointer"
              onClick={UserLogin}
              childrenClassName="flex items-center justify-center"
            >
              <span className="text-xl text-white/70 font-bold cursor-pointer">
                登录
              </span>
            </JTImage>
            <div className="flex items-center justify-between w-4/5 gap-1">
              <JTImage
                src={getImageUrl("baseModal/register_btn.png")}
                alt="register_btn"
                className="w-[3.5625rem] h-[2rem] cursor-pointer"
                childrenClassName="flex items-center justify-center"
                onClick={() => {
                  router.push("/userRegister");
                  handleCancel();
                }}
              >
                <span className="text-xs text-white/70 font-bold cursor-pointer">
                  注册
                </span>
              </JTImage>
              <JTImage
                src={getImageUrl("baseModal/check_btn.png")}
                alt="check_btn"
                className="w-[6.25rem] h-[2rem] cursor-pointer"
                childrenClassName="flex items-center justify-center"
                onClick={() => {
                  const newMethod =
                    loginMethod === "password" ? "code" : "password";
                  if (newMethod === "code") {
                    setUserForm({ ...userForm, password: "" });
                  } else {
                    setUserForm({ ...userForm, code: "" });
                  }
                  setLoginMethod(newMethod);
                }}
              >
                <span className="text-xs text-white/70 font-bold cursor-pointer">
                  切换登录方式
                </span>
              </JTImage>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
});
export const showLoginModal = () => {
  NiceModal.show(LoginModal);
};
