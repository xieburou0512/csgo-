"use client";
import React, { useState } from "react";
import NiceModal, { useModal } from "@ebay/nice-modal-react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import JTImage from "~/src/app/components/JTImage";
import getImageUrl from "~/src/utils/image";
import JTCSImage from "~/src/app/components/JTCSImage";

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

const RoleModal = NiceModal.create(() => {
  const router = useRouter();
  const modal = useModal();

  const handleCancel = () => {
    modal.resolve(false);
    modal.hide();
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
    <div className="fixed inset-0 z-50 flex items-center justify-center  bg-black bg-opacity-50">
      <motion.div
        className="w-[23.4375rem] h-auto relative"
        variants={modalVariants}
        initial="hidden"
        animate="visible"
      >
        <JTCSImage
          src={getImageUrl('roll/role_bg.png')}
          alt="modalBg"
          className="w-full h-full absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          sizes="100vw"
        />
        <div className="flex flex-col items-center justify-center py-[3.625rem]">
          <JTImage
            src={getImageUrl('roll/role_title.png')}
            alt="roleTitle"
            className="w-[8rem] h-[3.0625rem]"
          />
          <div className="flex items-center justify-center min-h-[50vh]">
            规则
          </div>
          <JTImage
            src={getImageUrl('roll/role_btn.png')}
            alt="roleBtn"
            className="w-[4.875rem] h-[2.25rem] cursor-pointer"
            onClick={() => handleCancel()}
          />
        </div>
      </motion.div>
    </div>
  );
});
export const showRoleModal = () => {
  NiceModal.show(RoleModal);
};
