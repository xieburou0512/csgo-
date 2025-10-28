"use client";
import React, { useMemo, useState } from "react";
import NiceModal, { useModal } from "@ebay/nice-modal-react";

import { useUserLogin } from "../../hooks/user/useUserLogin";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import JTImage from "../JTImage";
import getImageUrl from "~/src/utils/image";
import useBoxData from "../../(titleBack)/openBox/hooks/useBoxData";
import JTCSImage from "../JTCSImage";
import { BoxColorChance } from "../../(titleBack)/openBox/server/type";
import Box from "../../(titleBack)/openBox/components/Box";
const colorList = [
  {
    name: "1.00%",
    img: getImageUrl("openBox/gold.png"),
    color: "#FDE664",
    custom_rarity: "e4ae39",
  },
  {
    name: "10.00%",
    img: getImageUrl("openBox/red.png"),
    color: "#FFD8D7",
    custom_rarity: "eb4b4b",
  },
  {
    name: "20.00%",
    img: getImageUrl("openBox/purple.png"),
    color: "#FFE6FC",
    custom_rarity: "8847ff",
  },
  {
    name: "69.00%",
    img: getImageUrl("openBox/blue.png"),
    color: "#DAFBFF",
    custom_rarity: "5e98d9",
  },
];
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

const MoreBoxModal = NiceModal.create(
  ({ boxkey, kind }: { boxkey: string; kind: string }) => {
    const router = useRouter();
    const modal = useModal();
    console.log(boxkey);
    const { boxData } = useBoxData({ boxkeys: boxkey });
    const handleCancel = () => {
      modal.resolve(false);
      modal.hide();
    };

    const handleMaskClick = (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) {
        handleCancel();
      }
    };
    const colorItem = ({ item }: { item: BoxColorChance }) => {
      return colorList.find(
        (color) => color.custom_rarity === item.custom_rarity
      );
    };

    if (!modal.visible) {
      return null;
    }
    if (boxData)
      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center  bg-black bg-opacity-50">
          <motion.div
            className="w-[22.25rem] h-auto  relative"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
          >
            <JTImage
              src={getImageUrl("peakfight/create/modalBg.png")}
              alt="moreBoxModal"
              className="w-full aspect-[375/500] "
              childrenClassName="flex flex-col px-2 relative"
            >
              <img
                src={getImageUrl("icons/close.png")}
                alt="close"
                className="absolute top-3 right-3 w-[1.875rem] h-[1.875rem] z-10"
                onClick={handleCancel}
              />
              <div className="flex w-full pt-6">
                <div className=" aspect-[108/108] w-[6.4375rem] flex items-center justify-center">
                  <JTCSImage
                    src={process.env.NEXT_PUBLIC_ADMIN_URL + boxData.cover}
                    alt="box"
                    className="w-[80%] h-auto"
                  />
                </div>
                <div className="flex flex-col justify-center pl-2 flex-1 pt-6">
                  <div className="text-[#FFF425] text-sm">{boxData.name}</div>
                  <div className="text-white text-2xl flex justify-between">
                    <span className="text-[#FFFABD]">
                      {boxData.case_type_label}
                    </span>
                    <div className="text-money flex items-center gap-0.5">
                      <JTImage
                        src={getImageUrl("header/icon2.png")}
                        alt="GoldIcon"
                        className="w-[1.125rem] h-[1.1875rem]"
                      />
                      {boxData.price}
                    </div>
                  </div>
                  <div className="flex justify-center w-full">
                    <div className="flex justify-center w-[11.875rem] gap-0.5  ">
                      {boxData.color_chance.map(
                        (item: BoxColorChance, index) => {
                          const realItem = colorItem({ item });
                          return (
                            <JTImage
                              key={index}
                              src={realItem?.img || ""}
                              alt={realItem?.color || ""}
                              className="w-[3.125rem] h-[1.5rem]"
                              childrenClassName="flex items-center justify-center"
                              sizes="100vw"
                            >
                              <span
                                className="text-[0.625rem] font-bold font-stencil text-white"
                                style={{ color: realItem?.color || "" }}
                              >
                                {kind === "1" && <>{item.drop_chance}%</>}
                                {kind === "2" && <>{item.turbo_drop_chance}%</>}
                                {kind === "3" && <>{item.fly_drop_chance}%</>}
                              </span>
                            </JTImage>
                          );
                        }
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <div className="pt-5">
                <div className=" grid grid-cols-2 overflow-y-auto no-scrollbar  items-center w-full h-[19.25rem]">
                  {boxData.drops.map((item, index) => (
                    <div
                      className="flex items-center justify-center"
                      key={index}
                    >
                      <Box
                        level={item.item_info.custom_rarity}
                        className=" w-[7.125rem] h-[7.6875rem]"
                        weapon={item.item_info.icon_url}
                        id={index}
                        type={2}
                        active={true}
                        name={item.item_info.market_name_cn}
                        price={item.price}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </JTImage>
          </motion.div>
        </div>
      );
  }
);
export const showMoreBoxModal = (boxkey: string, kind: string) => {
  NiceModal.show(MoreBoxModal, { boxkey, kind });
};
