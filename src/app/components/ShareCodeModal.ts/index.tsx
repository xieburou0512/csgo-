"use client";
import React, { useState } from "react";
import NiceModal, { useModal } from "@ebay/nice-modal-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import useUserPromotion from "../../hooks/user/useUserPromotion";
import getImageUrl from "~/src/utils/image";
import JTImage from "../JTImage";
import { toast } from "../BaseToast";
import Image from "next/image";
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

const ShareCodeModal = NiceModal.create(() => {
  const router = useRouter();
  const modal = useModal();
  const { data } = useUserPromotion();
  const [copied, setCopied] = useState(false);

  const handleCancel = () => {
    modal.resolve(false);
    modal.hide();
  };

  const handleMaskClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleCancel();
    }
  };

  const handleCopyCode = async () => {
    if (!data?.code) return;

    try {
      await navigator.clipboard.writeText(data.code);
      setCopied(true);
      toast.success("分享码已复制到剪贴板！");
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      // 备用复制方案
      const textArea = document.createElement("textarea");
      textArea.value = data.code;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      toast.success("分享码已复制到剪贴板！");
      setTimeout(() => setCopied(false), 2000);
    }
  };
  const shareLink = `${window.location.origin}?code=${data?.code}`;
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      toast.success("分享链接已复制到剪贴板！");
    } catch (error) {
      // 备用复制方案
      const textArea = document.createElement("textarea");
      textArea.value = shareLink;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      toast.success("分享链接已复制到剪贴板！");
    }
  };

  if (!modal.visible) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm px-4"
      onClick={handleMaskClick}
    >
      <motion.div
        className="w-full max-w-sm relative overflow-hidden flex items-center justify-center flex-col gap-5"
        variants={modalVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="w-[20.8125rem] h-[29.4375rem] flex items-center justify-end flex-col gap-5">
          {/* <JTImage
            src={getImageUrl("share/share.png")}
            className=" w-[18.75rem] aspect-[280/460] absolute"
            alt=""
          ></JTImage> */}
          <JTCSImage
            src={getImageUrl("share/share.png")}
            alt=""
            width={280}
            height={460}
            className="w-[17.5rem] aspect-[280/460] absolute"
            sizes="100vw"
            unoptimized={true}
          />
          <JTCSImage
            src={getImageUrl("baseModal/shareBg.png")}
            alt=""
            width={333}
            height={471}
            className="w-[20.8125rem] aspect-[333/471] absolute"
            sizes="100vw"
            unoptimized={true}
          />
          <div className="flex justify-between items-center gap-2 ">
            <JTImage
              src={getImageUrl("baseModal/codeBg.png")}
              alt="shareCode"
              className="w-[9.4375rem] h-[2.375rem]"
              width={1920}
              height={1080}
              sizes="100vw"
              childrenClassName="flex items-center justify-center text-xs text-white/75"
            >
              <span className=" text-xl">{data?.code}</span>
            </JTImage>
          </div>
          <div className="flex justify-between items-center gap-2 pb-[3.1875rem]">
            <JTImage
              src={getImageUrl("baseModal/shareCode.png")}
              alt="copyCode"
              className="w-[6.5625rem] h-[1.9375rem] cursor-pointer"
              onClick={handleCopyCode}
            ></JTImage>
            <JTImage
              src={getImageUrl("baseModal/shareUrl.png")}
              alt="copyCode"
              className="w-[6.5625rem] h-[1.9375rem] cursor-pointer"
              onClick={handleCopyLink}
            ></JTImage>
          </div>
        </div>
        <JTImage
          src={getImageUrl("baseModal/close.png")}
          alt="close"
          className="w-10 h-10 cursor-pointer"
          onClick={handleCancel}
        ></JTImage>
      </motion.div>
    </div>
  );
});

export const showShareCodeModal = () => {
  NiceModal.show(ShareCodeModal);
};
