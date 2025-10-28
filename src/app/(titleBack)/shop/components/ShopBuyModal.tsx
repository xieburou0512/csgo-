"use client";
import React, { useState } from "react";
import NiceModal, { useModal } from "@ebay/nice-modal-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

import JTImage from "~/src/app/components/JTImage";
import { ShopItemType } from "../server/type";
import Box from "../../openBox/components/Box";
import { postBuy } from "../server/api";
import { toast } from "~/src/app/components/BaseToast";
import useUserInfo from "~/src/app/hooks/user/useUserInfo";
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

const ShopBuyModal = NiceModal.create(({ item }: { item: ShopItemType }) => {
  const router = useRouter();
  const modal = useModal();
  const {userInfo,mutate} = useUserInfo();
  const [loading, setLoading] = useState(false);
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

  const handleBuy = async () => {
    setLoading(true);
    if(loading){
        return;
    }
    try {
      const res = await postBuy({
       uid:{
        [item.uid]: 1,
       }
      });
      if (res.code === 0) {
        toast.success("兑换成功", { id: "buy_success" });
        handleCancel();
        mutate();
      }
    } catch (error:any) {
      toast.error(error.message || "兑换失败", { id: "buy_error" });
    } finally {
      setLoading(false);
    }
  };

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
        <JTImage
          src={getImageUrl('shop/modalBg.png')}
          alt=""
          className="w-[19.125rem] h-[18.25rem]"
          childrenClassName="flex items-center justify-center flex-col gap-3"
        >
          <Box
            weapon={item.item_info.icon_url}
            level={item.item_info.custom_rarity || "e4ae39"}
            name={item.item_info.market_name_cn}
            price={item.price}
            shadow="0rem 0.0625rem 6.25rem 1rem #F90"
            type={2}
            className=" w-[7.5rem]   aspect-[110/123]"
            active={true}
          />
          <JTImage
            src={getImageUrl('shop/btn.png')}
            alt=""
            className="w-[7.25rem] h-[2.875rem] cursor-pointer"
            onClick={handleBuy}
          />
        </JTImage>
      </motion.div>
    </div>
  );
});
export const showShopBuyModal = ({ item }: { item: ShopItemType }) => {
  NiceModal.show(ShopBuyModal, { item });
};
