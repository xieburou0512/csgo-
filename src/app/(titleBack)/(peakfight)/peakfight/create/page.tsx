"use client";

import { PeakBtn } from "../../components/RoomTab";
import { useEffect, useState, Suspense, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import usePeakFightType from "../../hooks/usePeakFightType";
import { BoxItemType, TypeItemType } from "../../server/type";
import useBoxList from "../../hooks/useBoxList";
import JTImage from "~/src/app/components/JTImage";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { createRoom } from "../../server/api";
import { toast } from "~/src/app/components/BaseToast";
import { BoxItem } from "./components/BoxItem";
import { betKind, peakTab } from "../../config";
import BaseNumber from "~/src/app/components/BaseNumber";
import getImageUrl from "~/src/utils/image";
import JTCSImage from "~/src/app/components/JTCSImage";
const Max = 12;

const CreatePaegContent = () => {
  const searchParams = useSearchParams();
  const bet_kind = searchParams.get("bet_kind");
  const kind = searchParams.get("kind");
  const router = useRouter();
  const { data: typeData } = usePeakFightType();
  const { data: boxData, setCategory, category } = useBoxList();

  const [select, setSelect] = useState<BoxItemType[]>([]);
  
  // 预加载音频文件
  const [audioFiles, setAudioFiles] = useState<{[key: string]: HTMLAudioElement}>({});

  // 预加载音频文件
  useEffect(() => {
    const audios: {[key: string]: HTMLAudioElement} = {};
    
    // 预加载三个音频文件
    audios["1"] = new Audio("https://jtcsgo.oss-cn-beijing.aliyuncs.com/web/music/kind1.MP3");
    audios["2"] = new Audio("https://jtcsgo.oss-cn-beijing.aliyuncs.com/web/music/kind2.MP3");
    audios["3"] = new Audio("https://jtcsgo.oss-cn-beijing.aliyuncs.com/web/music/kind3.MP3");
    
    // 预加载音频
    Object.values(audios).forEach(audio => {
      audio.preload = "auto";
      audio.load();
    });
    
    setAudioFiles(audios);
    
    // 清理函数
    return () => {
      Object.values(audios).forEach(audio => {
        audio.pause();
        audio.src = "";
      });
    };
  }, []);

  const handleSelect = (item: BoxItemType) => {
    if (select.length >= Max) return;
    setSelect([...select, item]);
  };
  const handleDel = (item: BoxItemType, index: number) => {
    const end = select.findIndex((s) => s.key === item.key);
    const list = [...select];
    list.splice(end, 1);
    setSelect(list);
  };
  const selectDel = (index: number) => {
    const list = [...select];
    list.splice(index, 1);
    setSelect(list);
  };

  const handleClear = () => {
    setSelect([]);
  };

  const handleCreate = async (type: number) => {
    if (select.length === 0)
      return toast.error("请选择箱子", { id: "create_room" });
    if (bet_kind !== "1" && bet_kind !== "2")
      return toast.error("参数错误", { id: "create_room" });
    const data = {
      cases: select.map((s) => s.key),
      number: 1,
      roomType: 1,
      totalJoiner: type,
      bet_kind: Number(bet_kind),
      bet_group_kind: type === 4 ? 2 : 1,
      kind: Number(kind),
    };
    try {
      const res = await createRoom(data);
      if (res.code === 0 && res.body.length > 0) {
        toast.success("创建成功", { id: "create_room" });
        router.push(`/peakfight/room/${res.body[0].rid}`);
      } else {
        toast.error(res.message || "创建失败", { id: "create_room" });
      }
    } catch (error: any) {
      toast.error(error.message || "创建失败", { id: "create_room" });
    }
  };
  const price = useMemo(() => {
    if(kind==="1"){
      return select.reduce((acc, curr) => acc + curr.price, 0);
    }
    if(kind==="2"){
      return select.reduce((acc, curr) => acc + curr.turbo_price, 0);
    }
    return select.reduce((acc, curr) => acc + curr.fly_price, 0);
  }, [select, kind]);
  useEffect(() => {
    if (typeData) {
      setCategory(typeData[0].category);
    }
  }, [typeData, bet_kind]);
  
  return (
    <div className="flex flex-col items-center justify-center relative w-full">
      <div className="flex items-center justify-center gap-2.5">
        {peakTab.map((item, index) => {
          if (index === 0) return null;
          return (
            <PeakBtn
              key={index}
              text={item.text}
              src={item.src}
              activeSrc={item.activeSrc}
              active={bet_kind === item.id}
              onClick={() => {
                router.replace(
                  `/peakfight/create?bet_kind=${item.id}&kind=${kind}`
                );
              }}
              color={item.color}
              className={"w-[9.75rem] h-[4.375rem] text-2xl"}
            />
          );
        })}
      </div>
      <div className="flex items-center gap-2.5 py-2">
        {betKind.map((item, index) => {
          return (
            <PeakBtn
              key={index}
              text={item.text}
              src={item.src}
              activeSrc={item.activeSrc}
              active={item.id === kind}
              onClick={() => {
                // 播放对应的音乐
                const audio = audioFiles[item.id];
                if (audio) {
                  audio.currentTime = 0; // 重置播放位置
                  audio.play().catch(console.error);
                }
                
                router.replace(
                  `/peakfight/create?bet_kind=${bet_kind}&kind=${item.id}`
                );
              }}
              color="#fff"
              className={"w-[5.6875rem] h-[2.5rem]"}
            />
          );
        })}
      </div>
      <div className="flex items-center gap-2.5 py-2">
        {typeData &&
          typeData.map((item: TypeItemType, index: number) => (
            <PeakBtn
              key={index}
              text={item.name}
              src={getImageUrl("peakfight/create/btn.png")}
              activeSrc={getImageUrl("peakfight/create/btnActive.png")}
              active={category === item.category}
              onClick={() => {
                setCategory(item.category);
              }}
              color={bet_kind === "1" ? "#FFD95B" : "#AEFFFF"}
              colorN="#171717"
              className={"w-[3.75rem] h-[1.8125rem] text-xs"}
            />
          ))}
      </div>
      <div
        className=" grid grid-cols-3 gap-2.5 duration-500"
        style={{ paddingBottom: select.length > 0 ? "16rem" : "0" }}
      >
        {boxData?.map((item: BoxItemType, index: number) => {
          const count = select.filter((s) => s.key === item.key).length;
          return (
            <BoxItem
              key={index}
              item={item}
              type={bet_kind}
              onClick={() => handleSelect(item)}
              del={() => handleDel(item, index)}
              count={count}
              kind={kind || "normal"}
              typeName={typeData?.find((t) => t.category === category)?.name||''}
            />
          );
        })}
      </div>
      <motion.div
        initial={{ height: "0", opacity: 0 }}
        animate={{
          height: select.length > 0 ? "auto" : "0",
          opacity: select.length > 0 ? 1 : 0,
        }}
        transition={{ duration: 0.5 }}
        className=" fixed bottom-0  w-[23.4375rem] z-30 "
        style={{
          backgroundImage: `url(${getImageUrl(
            "peakfight/create/footerBg.png"
          )})`,
        }}
      >
        <div className="flex flex-col relative w-full items-center duration-500 h-[8.75rem]">
          <JTImage
            src={bet_kind==="1" ? getImageUrl("peakfight/create/footerTop.png") : getImageUrl("peakfight/create/footerTop2.png")}
            alt="footerTop"
            className="w-full h-[3.625rem] -translate-y-2"
            childrenClassName="flex items-center justify-between px-6"
          >
            <div className="flex items-center justify-center gap-2">
              <div className=" w-[3.75rem]">
                {select.length}/{Max}
              </div>
              <span className="flex items-center gap-1 text-money">
                <JTImage
                  src={getImageUrl("header/icon2.png")}
                  alt="money"
                  className="w-5 h-[1.3125rem]"
                />
                <BaseNumber value={price} />
              </span>
            </div>
            <JTImage
              src={getImageUrl("peakfight/create/clear.png")}
              alt="clear"
              className="w-8 h-8 cursor-pointer"
              onClick={handleClear}
            />
          </JTImage>
          <div className=" pb-2 w-[21.875rem] flex overflow-x-auto gap-2 no-scrollbar">
            <AnimatePresence>
              {select.map((item, index) => (
                <motion.div
                  key={item.key + "-" + index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.3 }}
                >
                  <JTImage
                    src={getImageUrl("peakfight/create/boxBg.png")}
                    alt=""
                    className="w-[4.625rem] h-[4.625rem] shrink-0"
                    childrenClassName=" flex items-center justify-center"
                  >
                    <JTCSImage
                      src={getImageUrl("peakfight/create/del.png")}
                      alt="del"
                      width={1920}
                      height={1080}
                      unoptimized={true}
                      className="w-4 h-4 cursor-pointer absolute right-0 top-0"
                      onClick={() => {
                        selectDel(index);
                      }}
                      sizes="100vw"
                    />
                    <img
                      src={process.env.NEXT_PUBLIC_ADMIN_URL + item.cover}
                      alt="boxs"
                      className="w-[2.75rem] h-auto"
                    />
                    <span className=" leading-3 text-money absolute bottom-0 right-0">
                      {kind==="1"&&item.price}
                      {kind==="2"&&item.turbo_price}
                      {kind==="3"&&item.fly_price}
                    </span>
                  </JTImage>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <div className=" w-full  flex items-center justify-center h-[4.8125rem]  relative">
          <JTCSImage
            src={getImageUrl("peakfight/room/footer.png")}
            alt="footerBg"
            className=" absolute"
            width={1920}
            height={1080}
            sizes="100vw"
            unoptimized={true}
          />
          <div className="w-full h-full flex items-center justify-end gap-2.5 px-4">
            <JTImage
              src={getImageUrl("peakfight/room/btn2.png")}
              alt="btn2"
              className="w-[6.625rem] h-[3.3125rem] cursor-pointer"
              childrenClassName="flex items-center justify-center"
              onClick={() => handleCreate(2)}
            >
              双人
            </JTImage>
            <JTImage
              src={getImageUrl("peakfight/room/btn2.png")}
              alt="btn2"
              className="w-[6.625rem] h-[3.3125rem] cursor-pointer"
              childrenClassName="flex items-center justify-center"
              onClick={() => handleCreate(3)}
            >
              三人
            </JTImage>
            <JTImage
              src={getImageUrl("peakfight/room/btn2.png")}
              alt="btn2"
              className="w-[6.625rem] h-[3.3125rem] cursor-pointer"
              childrenClassName="flex items-center justify-center"
              onClick={() => handleCreate(4)}
            >
              2v2
            </JTImage>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
const CreatePaeg = () => {
  return (
    <Suspense fallback={<div>加载中...</div>}>
      <CreatePaegContent />
    </Suspense>
  );
};
export default CreatePaeg;
