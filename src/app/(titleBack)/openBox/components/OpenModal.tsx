import NiceModal, { useModal } from "@ebay/nice-modal-react";
import EndTitle from "@/assets/openBox/openModal/endTitle.png";
import Image from "next/image";
import ModalBgs from "@/assets/openBox/modalBgs.png";
import Line1 from "@/assets/openBox/line1.png";
import Box from "./Box";
import useShowPlugins from "~/src/app/hooks/useShowPlugins";
import { useMemo, useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import useBoxData from "../hooks/useBoxData";
import JTImage from "~/src/app/components/JTImage";
import { OpenBoxResponse } from "../server/type";
import { toast } from "~/src/app/components/BaseToast";
import { serverBreak } from "../server/api";
import useUserInfo from "~/src/app/hooks/user/useUserInfo";
import getImageUrl from "~/src/utils/image";
import JTCSImage from "~/src/app/components/JTCSImage";

const OpenModal = NiceModal.create(
  ({
    openEnd,
    showAnimation,
  }: {
    openEnd: { item: OpenBoxResponse; index: number }[];
    showAnimation: boolean;
  }) => {
    const { boxData, key } = useBoxData({});
    const { ref } = useShowPlugins();
    const { mutate: userMutate } = useUserInfo();
    const modal = useModal();
    const [startAnimation, setStartAnimation] = useState<boolean>(false);
    const [animationEnd, setAnimationEnd] = useState<boolean>(false);
    const [selectItem, setSelectItem] = useState<OpenBoxResponse[]>([]);

    // 音频管理
    const music1Ref = useRef<HTMLAudioElement | null>(null);
    const music2Ref = useRef<HTMLAudioElement | null>(null);
    const music3Ref = useRef<HTMLAudioElement | null>(null);

    // 预加载音频
    useEffect(() => {
      if (modal.visible && showAnimation) {
        try {
          // 预加载所有音频
          const music1 = new Audio(
            "https://jtcsgo.oss-cn-beijing.aliyuncs.com/web/music/music1.mp3"
          );
          const music2 = new Audio(
            "https://jtcsgo.oss-cn-beijing.aliyuncs.com/web/music/music2.mp3"
          );
          const music3 = new Audio(
            "https://jtcsgo.oss-cn-beijing.aliyuncs.com/web/music/music3.mp3"
          );

          music1.volume = 0.8;
          music2.volume = 0.6;
          music3.volume = 0.8;

          music1.preload = "auto";
          music2.preload = "auto";
          music3.preload = "auto";

          music1Ref.current = music1;
          music2Ref.current = music2;
          music3Ref.current = music3;

          // 立即播放开始音效
          music1.play().catch(console.log);
        } catch (error) {
          console.log("音效预加载失败:", error);
        }
      }

      return () => {
        // 清理音频
        if (music1Ref.current) {
          music1Ref.current.pause();
          music1Ref.current = null;
        }
        if (music2Ref.current) {
          music2Ref.current.pause();
          music2Ref.current = null;
        }
        if (music3Ref.current) {
          music3Ref.current.pause();
          music3Ref.current = null;
        }
      };
    }, [modal.visible, showAnimation]);

    // 管理动画音效
    useEffect(() => {
      if (startAnimation && showAnimation) {
        // 停止开始音效，播放循环音效
        if (music1Ref.current) {
          music1Ref.current.pause();
        }
        if (music2Ref.current) {
          music2Ref.current.currentTime = 0;
          music2Ref.current.play()
        }
      }
    }, [startAnimation, showAnimation]);

    // 动画结束时播放结束音效
    useEffect(() => {
      if (animationEnd && showAnimation) {
        // 停止循环音效，播放结束音效
        // if (music2Ref.current) {
        //   music2Ref.current.pause();
        // }
        if (music3Ref.current) {
          music3Ref.current.currentTime = 0;
          music3Ref.current.play().catch(console.log);
        }
      }
    }, [animationEnd, showAnimation]);

    useEffect(() => {
      if (animationEnd || !showAnimation) {
        setSelectItem(openEnd.map((i) => i.item));
      }
    }, [animationEnd, showAnimation, openEnd]);

    const handleSelect = (item: OpenBoxResponse) => {
      setSelectItem((prev) => {
        if (prev.some((selected) => selected.pid === item.pid)) {
          return prev.filter((selected) => selected.pid !== item.pid);
        } else {
          return [...prev, item];
        }
      });
    };

    const [breakLoading, setBreakLoading] = useState<boolean>(false);
    const BreakPrice = useMemo(() => {
      return selectItem
        .reduce((acc, item) => {
          return acc + item.price;
        }, 0)
        .toFixed(2);
    }, [selectItem]);
    const breakHandle = async () => {
      if (selectItem.length === 0)
        return toast.error("请选择要分解的物品", { id: "break_no" });
      if (breakLoading) return;
      setBreakLoading(true);
      try {
        const res = await serverBreak({
          uids: selectItem.map((item) => item.pid),
        });
        if (res.code === 0) {
          toast.success("分解成功", { id: "break_success" });
          userMutate();
          handleCancel();
        }
      } catch (error) {
        toast.error("分解失败", { id: "break_error" });
      } finally {
        setBreakLoading(false);
      }
    };
    // 为每一行/列生成一个独立的随机偏移量
    const randomOffsetsRem = useMemo(() => {
      if (!modal.visible) return [];
      const maxFloat = 0.9375; // rem
      return Array.from(
        { length: openEnd.length },
        () => (Math.random() - 0.5) * 2 * maxFloat
      );
    }, [modal.visible, openEnd]);

    const LAPS = 10;

    const extendedDropsList = useMemo(() => {
      if (!boxData?.drops) return [];
      return Array.from({ length: LAPS }).flatMap((_, lapIndex) =>
        boxData.drops.map((item, itemIndex) => ({
          ...item,
          uniqueKey: `lap-${lapIndex}-item-${item.item_info.id}-${itemIndex}`,
        }))
      );
    }, [boxData?.drops]);

    useEffect(() => {
      if (modal.visible) {
        const timer = setTimeout(() => setStartAnimation(true), 10);
        return () => {
          clearTimeout(timer);
          setStartAnimation(false);
          setAnimationEnd(false);
        };
      }
    }, [modal.visible, openEnd]);
    const handleCancel = () => {
      modal.resolve(false);
      modal.hide();
    };
    if (!modal.visible) {
      return null;
    }
    if (animationEnd || !showAnimation)
      return (
        <div
          className="fixed inset-0 z-50 flex  justify-center bg-black bg-opacity-50"
          ref={ref}
        >
          <div className="w-[23.4375rem] relative overflow-hidden flex flex-col items-center">
            <JTImage
              src={getImageUrl("openBox/openModal/endTitle.png")}
              alt="endTitle"
              className="w-[9.75rem] h-[7.875rem] absolute top-0 "
            />
            <div className="w-full py-10 flex justify-center flex-wrap gap-1 gap-y-5">
              {openEnd.map((item) => {
                return (
                  <Box
                    key={item.item.pid}
                    className=" w-[7.125rem] h-[7.6875rem]"
                    level={item.item.custom_rarity}
                    weapon={item.item.icon_url}
                    active={selectItem.some(
                      (selected) => selected.pid === item.item.pid
                    )}
                    name={item.item.market_name_cn}
                    onChange={() => handleSelect(item.item)}
                    type={2}
                    shadow="0 0 25px 5px rgba(255,255,255,1)"
                    price={item.item.price}
                  />
                );
              })}
            </div>
            <div className="w-full flex justify-center  mt-2 text-white text-base gap-5">
              <JTImage
                src={getImageUrl("openBox/openModal/breakBtn.png")}
                alt="openBtn"
                className="w-[6.25rem] h-[3.125rem]  cursor-pointer"
                childrenClassName="flex items-center justify-center"
                onClick={() => breakHandle()}
              >
                <span className="flex items-center justify-center gap-0.5">
                  <span className="text-money flex items-center justify-center text-xs">
                    <JTImage
                      src={getImageUrl("header/icon2.png")}
                      alt="money"
                      className="w-[0.75rem] h-[0.8125rem]"
                    />
                    {BreakPrice}
                  </span>
                  分解
                </span>
              </JTImage>
              <JTImage
                src={getImageUrl("openBox/openModal/breakBtn.png")}
                alt="openBtn"
                className="w-[6.25rem] h-[3.125rem] cursor-pointer"
                childrenClassName="flex items-center justify-center"
                onClick={() => handleCancel()}
              >
                <span>确定</span>
              </JTImage>
            </div>
          </div>
        </div>
      );
    else
      return (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
          ref={ref}
        >
          <div className="w-[23.4375rem] relative overflow-hidden">
            {openEnd.length <= 2 && (
              <>
                <JTCSImage
                  src={getImageUrl("openBox/modalBg.png")}
                  width={1920}
                  height={1080}
                  unoptimized={true}
                  alt="modalBg"
                  className="w-full h-full z-10 relative"
                  sizes="100vw"
                />
                <JTCSImage
                  src={getImageUrl("openBox/modalBgs.png")}
                  alt="modalBg"
                  width={1920}
                  height={1080}
                  unoptimized={true}
                  className=" absolute"
                  sizes="100vw"
                />
                <div className=" absolute -top-[0.5625rem] z-10 left-1/2 h-[13.1875rem]  -translate-x-1/2 w-[1.6875rem] flex flex-col items-center justify-center overflow-hidden">
                  <JTCSImage
                    src={getImageUrl("openBox/line1.png")}
                    width={1920}
                    height={1080}
                    unoptimized={true}
                    alt="line1"
                    className="w-full absolute top-0 z-10"
                    sizes="100vw"
                  />
                  <motion.div
                    initial={{ y: "-100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 3, ease: "easeOut", delay: 0.5 }}
                    className=" w-px h-[9.625rem] bg-gradient-yellow shadow-yellow-shadow absolute"
                  ></motion.div>
                  <JTCSImage
                    src={getImageUrl("openBox/line1.png")}
                    width={1920}
                    height={1080}
                    unoptimized={true}
                    alt="line1"
                    className=" absolute bottom-0 w-full rotate-180"
                    sizes="100vw"
                  />
                </div>

                <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center  overflow-hidden">
                  {Array.from({ length: openEnd.length }).map((_, rowIndex) => {
                    const targetLap = LAPS - 2;
                    const targetItemOriginalIndex = openEnd[rowIndex];
                    const finalTargetIndex =
                      targetItemOriginalIndex.index >= 0
                        ? targetItemOriginalIndex.index +
                          (boxData?.drops.length ?? 0) * targetLap
                        : -1;
                    const CONTAINER_WIDTH_REM_H = 23.4375;
                    const ITEM_WIDTH_REM_H = 5;
                    const finalXOffsetRem =
                      finalTargetIndex >= 0
                        ? CONTAINER_WIDTH_REM_H / 2 -
                          ITEM_WIDTH_REM_H / 2 -
                          finalTargetIndex * ITEM_WIDTH_REM_H
                        : 0;

                    return (
                      <div
                        key={rowIndex}
                        className="w-full  flex items-center overflow-hidden"
                      >
                        <div
                          className={`flex ${
                            startAnimation ? "scroll-container-animation" : ""
                          }`}
                          onAnimationEnd={() => {
                            if (rowIndex === openEnd.length - 1) {
                              setAnimationEnd(true);
                            }
                          }}
                          style={
                            {
                              "--final-x-offset": `${
                                finalXOffsetRem +
                                (randomOffsetsRem[rowIndex] || 0)
                              }rem`,
                              "--animation-delay": `${rowIndex * 0.15}s`,
                            } as React.CSSProperties
                          }
                        >
                          {extendedDropsList.map((item) => (
                            <Box
                              key={item.uniqueKey}
                              width="5rem"
                              level={item.item_info.custom_rarity}
                              weapon={item.item_info.icon_url}
                              type={1}
                            />
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {openEnd.length > 2 && (
              <>
                <JTCSImage
                  src={ModalBgs}
                  alt="modalBg"
                  width={1920}
                  height={1080}
                  unoptimized={true}
                  className=" absolute w-full h-full"
                  sizes="100vw"
                />
                <JTCSImage
                  src={getImageUrl("openBox/modalBg2.png")}
                  alt="modalBg"
                  className="w-full h-full z-10 relative"
                  sizes="100vw"
                  width={1920}
                  height={1080}
                  unoptimized={true}
                />
                
                <div className="h-[18.375rem]  absolute top-0 left-0 w-full flex items-center justify-center bg-black/30 rounded-lg">
                  <div className=" absolute top-1/2 -translate-y-1/2 z-10 left-0 w-full flex items-center justify-center overflow-hidden">
                    <JTCSImage
                      src={Line1}
                      alt="line1"
                      className="w-[1.6875rem] -rotate-90 absolute left-0 z-10"
                      sizes="100vw"
                      width={1920}
                      height={1080}
                      unoptimized={true}
                    />
                    <motion.div
                      initial={{ x: "-100%", opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ duration: 3, ease: "easeOut", delay: 0.5 }}
                      className="h-px w-full bg-gradient-yellow shadow-yellow-shadow2"
                    ></motion.div>
                    <JTCSImage
                      src={Line1}
                      alt="line1"
                      className="w-[1.6875rem] rotate-90 "
                      sizes="100vw"
                      width={1920}
                      height={1080}
                      unoptimized={true}
                    />
                  </div>
                  <div className="flex h-full ">
                    {Array.from({ length: openEnd.length }).map(
                      (_, colIndex) => {
                        const targetLap = LAPS - 2;
                        const targetItemOriginalIndex = openEnd[colIndex];
                        const finalTargetIndex =
                          targetItemOriginalIndex.index >= 0
                            ? targetItemOriginalIndex.index +
                              (boxData?.drops.length ?? 0) * targetLap
                            : -1;
                        const CONTAINER_HEIGHT_REM_V = 18.375;
                        const ITEM_HEIGHT_REM_V = 4.1875;
                        const finalYOffsetRem =
                          finalTargetIndex >= 0
                            ? CONTAINER_HEIGHT_REM_V / 2 -
                              ITEM_HEIGHT_REM_V / 2 -
                              finalTargetIndex * ITEM_HEIGHT_REM_V
                            : 0;

                        return (
                          <div
                            key={colIndex}
                            className="flex flex-col h-full overflow-hidden"
                          >
                            <div
                              className={`flex flex-col ${
                                startAnimation
                                  ? "scroll-container-vertical-animation"
                                  : ""
                              }`}
                              onAnimationEnd={() => {
                                if (colIndex === openEnd.length - 1) {
                                  setAnimationEnd(true);
                                }
                              }}
                              style={
                                {
                                  "--final-y-offset": `${
                                    finalYOffsetRem +
                                    (randomOffsetsRem[colIndex] || 0)
                                  }rem`,
                                  "--animation-delay": `${colIndex * 0.15}s`,
                                } as React.CSSProperties
                              }
                            >
                              {extendedDropsList.map((item) => (
                                <Box
                                  key={item.uniqueKey}
                                  width="4.1875rem"
                                  level={item.item_info.custom_rarity}
                                  weapon={item.item_info.icon_url}
                                  type={1}
                                />
                              ))}
                            </div>
                          </div>
                        );
                      }
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      );
  }
);

export const showOpenModal = ({
  openEnd,
  showAnimation,
}: {
  openEnd: { item: OpenBoxResponse; index: number }[];
  showAnimation: boolean;
}) => {
  NiceModal.show(OpenModal, { openEnd, showAnimation });
};
