"use client";
import React, { useState } from "react";
import NiceModal, { useModal } from "@ebay/nice-modal-react";
import Image from "next/image";
import { motion } from "framer-motion";
import BaseInput from "@/app/components/BaseInput";
import { editNamePost } from "../server";
import { toast } from "~/src/app/components/BaseToast";
import useUserInfo from "~/src/app/hooks/user/useUserInfo";
import { getImageUrl } from "@/utils/image";
import JTImage from "~/src/app/components/JTImage";
import JTCSImage from "~/src/app/components/JTCSImage";
// import { serverUpdateNickname } from "@/app/hooks/user/server"; // 假设的更新接口

const modalVariants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
    transition: { duration: 0.2, ease: "easeIn" },
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

const EditNameModal = NiceModal.create(({ userName }: { userName: string }) => {
  const modal = useModal();
  const [nickname, setNickname] = useState(userName);
  const { mutate } = useUserInfo();
  const handleCancel = () => {
    modal.resolve(false);
    modal.hide();
  };

  const handleMaskClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleCancel();
    }
  };

  const handleSubmit = async () => {
    if (!nickname.trim()) {
      toast("昵称不能为空", { id: "user_name_empty" });
      return;
    }
    try {
      await editNamePost({ username: nickname });
      toast.success("昵称修改成功", { id: "user_name_success" });
      mutate();
      modal.hide();
    } catch (error: any) {
      toast.error(error.message || "修改失败", { id: "user_name_error" });
    }
    // toast.success("昵称修改成功"); // 预留
    // modal.resolve(true);
    // modal.hide();
  };

  if (!modal.visible) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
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
          width={90}
          height={90}
          unoptimized={true}
          className="w-[calc(100%-2.875rem)] h-full absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          sizes="100vw"
        />
        <div className="w-full h-full absolute left-0 top-0 z-10 pointer-events-none">
          <JTCSImage
            src={getImageUrl("baseModal/modalBgs.png")}
            alt="modalBgs"
            width={90}
            height={90}
            unoptimized={true}
            className="w-[5.625rem] h-auto absolute left-0 -translate-y-1/3"
            sizes="100vw"
          />
          <JTCSImage
            src={getImageUrl("baseModal/modalBgs.png")}
            alt="modalBgs"
            width={90}
            height={90}
            unoptimized={true}
            className="w-[5.625rem] h-auto absolute right-0 -translate-y-1/3 rotate-90"
            sizes="100vw"
          />
          <JTCSImage
            src={getImageUrl("baseModal/modalBgs.png")}
            alt="modalBgs"
            width={90}
            height={90}
            unoptimized={true}
            className="w-[5.625rem] h-auto absolute left-0 bottom-0 translate-y-1/3 -rotate-90"
            sizes="100vw"
          />
          <JTCSImage
            src={getImageUrl("baseModal/modalBgs.png")}
            alt="modalBgs"
            width={90}
            height={90}
            unoptimized={true}
            className="w-[5.625rem] h-auto absolute right-0 bottom-0 translate-y-1/3 rotate-180"
            sizes="100vw"
          />
        </div>
        <div className="min-h-[16rem] flex flex-col gap-4 relative items-center w-full pb-8">
          <div className="relative h-[3.75rem] w-full">
            <JTCSImage
              src={getImageUrl("baseModal/titleBg.png")}
              alt="titleBg"
              width={1920}
              height={1080}
              unoptimized={true}
              sizes="100vw"
            />
            <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">修改昵称</span>
              <JTCSImage
                src={getImageUrl("baseModal/exit.png")}
                alt="exit"
                onClick={handleCancel}
                className="w-9 h-auto absolute right-6 z-10 cursor-pointer"
                width={1920}
                height={1080}
                sizes="100vw"
                unoptimized={true}
              />
            </div>
          </div>
          <div className="flex flex-col gap-6 relative z-20 w-full items-center pt-4">
            <BaseInput
              bgImage={getImageUrl("baseModal/input.png")}
              containerClassName="w-[15.125rem] h-[3.125rem]"
              placeholder="请输入新的昵称"
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
            />
            <JTImage
              src={getImageUrl("realName/btn.png")}
              alt="btn"
              className="w-[8.625rem] h-[3.375rem] cursor-pointer"
              onClick={handleSubmit}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
});

export const showEditNameModal = (nickname: string) => {
  return NiceModal.show(EditNameModal, { userName: nickname });
};
