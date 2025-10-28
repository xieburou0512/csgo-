"use client";
import Image from "next/image";
import { useMemo, useState, useRef, useEffect } from "react";
import { useUserHeight } from "~/src/app/hooks/useUserHeight";
import { showOpenModal } from "../components/OpenModal";
import JTImage from "~/src/app/components/JTImage";
import Link from "next/link";
import useBoxData from "../hooks/useBoxData";
import { serverOpenBox } from "../server/api";
import useUserInfo from "~/src/app/hooks/user/useUserInfo";
import { toast } from "~/src/app/components/BaseToast";
import { BoxColorChance, BoxData } from "../server/type";
import getImageUrl from "~/src/utils/image";
import { useRouter } from "next/navigation";
import JTCSImage from "~/src/app/components/JTCSImage";

const typeList = [
  {
    name: "普通模式",
    type: 0,
    img: getImageUrl("openBox/type1.png"),
    value: "drop_chance",
    price: "price",
    kind: "normal",
  },
  {
    name: "狂暴模式",
    type: 1,
    img: getImageUrl("openBox/type2.png"),
    value: "turbo_drop_chance",
    price: "turbo_price",
    kind: "turbo",
  },
  {
    name: "升压模式",
    type: 2,
    img: getImageUrl("openBox/type3.png"),
    value: "fly_drop_chance",
    price: "fly_price",
    kind: "fly",
  },
];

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

const OpenBox = () => {
  const [nums, setNums] = useState<number>(1);
  const [type, setType] = useState<string>("drop_chance");
  const { userHeight } = useUserHeight();
  const { boxData, key } = useBoxData({});
  const { mutate: userMutate } = useUserInfo();
  const [openLoading, setOpenLoading] = useState<boolean>(false);
  const router = useRouter();

  // 预加载音频实例
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  // 预加载kind音频文件
  const [kindAudioFiles, setKindAudioFiles] = useState<{[key: number]: HTMLAudioElement}>({});

  // 在组件挂载时预加载音频
  useEffect(() => {
    try {
      const audio = new Audio(
        "https://jtcsgo.oss-cn-beijing.aliyuncs.com/web/music/btn.mp3"
      );
      audio.volume = 1;
      audio.preload = "auto"; // 预加载音频数据
      audioRef.current = audio;

      // 预加载音频（可选：静默播放一次以确保加载）
      audio.load();
      
      // 预加载kind音频文件
      const kindAudios: {[key: number]: HTMLAudioElement} = {};
      
      kindAudios[0] = new Audio("https://jtcsgo.oss-cn-beijing.aliyuncs.com/web/music/kind1.MP3");
      kindAudios[1] = new Audio("https://jtcsgo.oss-cn-beijing.aliyuncs.com/web/music/kind2.MP3");
      kindAudios[2] = new Audio("https://jtcsgo.oss-cn-beijing.aliyuncs.com/web/music/kind3.MP3");
      
      // 预加载kind音频
      Object.values(kindAudios).forEach(audio => {
        audio.preload = "auto";
        audio.load();
      });
      
      setKindAudioFiles(kindAudios);
      
      // 清理函数
      return () => {
        Object.values(kindAudios).forEach(audio => {
          audio.pause();
          audio.src = "";
        });
      };
    } catch (error) {
      console.log("音效预加载失败:", error);
    }
  }, []);

  // 音效播放函数 - 使用预加载的音频
  const playButtonSound = () => {
    try {
      if (audioRef.current) {
        // 重置播放位置以支持快速连续点击
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch((error) => {
          console.log("音效播放失败:", error);
        });
      }
    } catch (error) {
      console.log("音效播放失败:", error);
    }
  };

  // 处理按钮点击，包含音效播放
  const handleNumsChange = (newNum: number) => {
    if (nums !== newNum) {
      playButtonSound();
      setNums(newNum);
    }
  };

  const price = useMemo(() => {
    const data = typeList.find((item) => item.value === type)?.price;
    if (boxData && data) {
      const priceValue = boxData[data as keyof BoxData];
      if (typeof priceValue === "number") {
        return (priceValue * nums).toFixed(2);
      }
    }
    return "0.00";
  }, [boxData, nums, type]);

  const open = async () => {
    if (openLoading) return;

    // 播放开箱音效
    try {
      const openAudio = new Audio(
        "https://jtcsgo.oss-cn-beijing.aliyuncs.com/web/music/open.mp3"
      );
      openAudio.volume = 1;
      openAudio.play().catch(console.log);
    } catch (error) {
      console.log("开箱音效播放失败:", error);
    }

    setOpenLoading(true);
    try {
      const data = {
        key: key as string,
        try: false,
        count: nums,
        kind: typeList.find((item) => item.value === type)?.kind as string,
      };
      const res = await serverOpenBox(data);
      if (res.code === 0) {
        const endData = res.body.map((item) => {
          const index =
            boxData?.drops.findIndex((drop) => drop.item_info.id === item.id) ??
            -1;
          return {
            item,
            index,
          };
        });
        toast.success("开启成功", { id: "open_success" });
        userMutate();
        showOpenModal({ openEnd: endData, showAnimation: true });
      }
    } catch (error) {
      toast.error("开启失败", { id: "open_error" });
    } finally {
      setOpenLoading(false);
    }
  };

  const colorItem = ({ item }: { item: BoxColorChance }) => {
    return colorList.find(
      (color) => color.custom_rarity === item.custom_rarity
    );
  };

  if (boxData)
    return (
      <div className="relative ">
        <div className=" relative ">
          <JTCSImage
            src={getImageUrl("openBox/openBg.png")}
            alt="openBg"
            width={1920}
            height={1080}
            unoptimized={true}
            className="w-full h-[calc(var(--vh,1vh)*64)] "
            sizes="100vw"
          />
          <div className=" absolute w-full bottom-0">
            <div className="flex items-center absolute bottom-4 w-full justify-center gap-2.5">
              {typeList.map((item, index) => (
                <div
                  key={index}
                  className=" relative flex items-center justify-center cursor-pointer "
                  onClick={() => {
                    // 播放对应的预加载音频
                    const audio = kindAudioFiles[item.type];
                    if (audio) {
                      audio.currentTime = 0; // 重置播放位置
                      audio.play().catch(console.error);
                    }

                    setType(item.value);
                  }}
                >
                  <JTImage
                    src={
                      type === item.value
                        ? item.img
                        : getImageUrl("openBox/typeNone.png")
                    }
                    alt="Type_None"
                    className="w-[5.6875rem] h-[2.5rem]"
                  >
                    <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
                      <span
                        className={`text-white text-sm font-bold ${
                          type === item.value ? "text-white" : "text-white/20"
                        }`}
                      >
                        {item.name}
                      </span>
                    </div>
                  </JTImage>
                </div>
              ))}
            </div>
            <JTCSImage
              src={getImageUrl("openBox/openBottom.png")}
              alt="openBottom"
              width={1920}
              height={1080}
              unoptimized={true}
              className="w-full h-auto"
              sizes="100vw"
            />
          </div>

          <div className="w-full flex justify-center absolute top-1/2 -translate-y-1/2">
            <JTCSImage
              src={process.env.NEXT_PUBLIC_ADMIN_URL + boxData.cover}
              alt="mockBox"
              width={1920}
              height={1080}
              unoptimized={true}
              className="w-[8.75rem] h-auto animate-float"
              sizes="100vw"
            />
          </div>
        </div>
        <div className=" absolute top-0 flex w-full flex-col ">
          <div className="w-full flex justify-between px-4">
            <div
              onClick={() => {
                router.push(`/luckyRecord/${key}`);
              }}
            >
              <JTCSImage
                src={getImageUrl("openBox/luckyBtn.png")}
                alt="luckyBtn"
                width={1920}
                height={1080}
                unoptimized={true}
                className="w-auto h-[2.25rem] cursor-pointer"
                sizes="100vw"
              />
            </div>
            <Link href={`/boxMore/${key}`}>
              <JTCSImage
                src={getImageUrl("openBox/moreBtn.png")}
                alt="moreBtn"
                width={1920}
                height={1080}
                unoptimized={true}
                className="w-auto h-[2.25rem] cursor-pointer"
                sizes="100vw"
              />
            </Link>
          </div>
          <div className=" relative flex justify-center items-center mt-3">
            <JTCSImage
              src={getImageUrl("openBox/boxName.png")}
              alt="boxName"
              width={1920}
              height={1080}
              unoptimized={true}
              className="w-full h-auto"
              sizes="100vw"
            />
            <span
              className=" absolute  text-xl text-transparent bg-clip-text
                bg-shimmer-gradient
                bg-200% animate-text-shimmer
                drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]"
            >
              {boxData?.name}
            </span>
          </div>
        </div>
        <div className="flex justify-center w-full px-4  gap-2">
          {boxData?.color_chance.map((item: BoxColorChance, index) => {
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
                  {item[type as keyof BoxColorChance]}%
                </span>
              </JTImage>
            );
          })}
        </div>
        <div className="flex justify-center w-full px-4 mt-4 gap-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className=" relative flex items-center justify-center cursor-pointer "
              onClick={() => handleNumsChange(index + 1)}
            >
              {nums === index + 1 ? (
                <JTImage
                  src={getImageUrl("openBox/btnA.png")}
                  alt="BtnA"
                  className="w-[3.4375rem] h-[2.0625rem]"
                />
              ) : (
                <JTImage
                  src={getImageUrl("openBox/btnN.png")}
                  alt="BtnN"
                  className="w-[3.4375rem] h-[2.0625rem]"
                />
              )}
              <span
                className={`absolute  text-xl font-bold  ${
                  nums === index + 1 ? "text-white" : "text-[#4C4C4C]"
                }`}
              >
                {index + 1}
              </span>
            </div>
          ))}
        </div>
        <JTImage
          src={getImageUrl("openBox/openBtn.png")}
          alt="openBtn"
          className="w-[8.1875rem] h-[3.8125rem] mt-4 mx-auto cursor-pointer"
          onClick={open}
          width={268}
          height={122}
          unoptimized={true}
          childrenClassName="flex items-center text-sm   justify-center text-white gap-1"
        >
          <span className="text-money flex items-center">
            <JTImage
              src={getImageUrl("header/icon2.png")}
              alt="money"
              className="w-[0.75rem] h-[0.8125rem]"
            />
            {price}
          </span>
          <span>开启</span>
        </JTImage>
      </div>
    );
};
export default OpenBox;
