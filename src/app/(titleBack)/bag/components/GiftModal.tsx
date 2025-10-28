"use client";
import React, { useEffect, useState } from "react";
import NiceModal, { useModal } from "@ebay/nice-modal-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import JTImage from "~/src/app/components/JTImage";
import ModalBg from "@/assets/bag/modalBg.png";
import { Select, SelectSection, SelectItem } from "@heroui/select";
import useUserInfo from "~/src/app/hooks/user/useUserInfo";
import { toast } from "~/src/app/components/BaseToast";
import { serverGift, serverWithdraw } from "../server/api";
import BaseInput from "~/src/app/components/BaseInput";
import getImageUrl from "~/src/utils/image";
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

const GiftModal = NiceModal.create(({ uids }: { uids: string[] }) => {
  const modal = useModal();
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState<string>("");
  const handleCancel = () => {
    modal.resolve(false);
    modal.hide();
  };

  const handleExtract = async () => {
    if (!userId) {
      // 可以在这里添加提示用户选择Steam链接的逻辑
      toast.error("请输入用户ID");
      return;
    }

    setLoading(true);

    try {
      const res = await serverGift({
        uid: uids[0],
        dest_userid: userId,
      });

      if (res.success) {
        toast.success("赠送成功!", { id: "withdraw" });
        modal.resolve({ success: true, message: "赠送成功" });
      } else {
        toast.error(res.msg || "赠送失败");
        modal.resolve({ success: false, message: res.msg || "赠送失败" });
      }
    } catch (error: any) {
      toast.error(error.msg || "赠送失败");
      modal.resolve({ success: false, message: error.msg || "赠送失败" });
    } finally {
      setLoading(false);
      modal.hide();
    }
  };
  const handleMaskClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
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
        className="w-[22.25rem] h-auto px-[1.625rem] relative "
        variants={modalVariants}
        initial="hidden"
        animate="visible"
      >
        <JTImage
          src={ModalBg}
          alt="modalBg"
          className="w-[19rem] h-[12.75rem]"
          childrenClassName="p-10 justify-between flex flex-col"
        >
          <span className="text-[#68F5F8]">输入用户ID</span>
          <BaseInput
            bgImage={getImageUrl("baseModal/input.png")}
            containerClassName="w-[12.5rem] aspect-[242/50]"
            onChange={(e) => setUserId(e.target.value)}
          />
          <div className="w-full flex justify-end gap-5">
            <span
              className="text-[#AE2525] cursor-pointer"
              onClick={handleCancel}
            >
              取消
            </span>
            <span
              className={`text-[#68F5F8] cursor-pointer ${
                loading ? "opacity-50" : ""
              }`}
              onClick={loading ? undefined : handleExtract}
            >
              {loading ? "赠送中..." : "赠送"}
            </span>
          </div>
        </JTImage>
      </motion.div>
    </div>
  );
});
export const showGiftModal = ({ uids }: { uids: string[] }) => {
  return NiceModal.show(GiftModal, { uids });
};
