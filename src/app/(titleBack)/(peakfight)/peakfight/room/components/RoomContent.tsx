"use client";
import JTImage from "~/src/app/components/JTImage";
import Image from "next/image";
import LayeredImage from "~/src/app/components/LayeredImage";
import { BetItemType, RoomDetailType } from "../../../server/type";
import RoomBox from "./RoomBox";
import { RefObject, useEffect, useMemo, useRef, useState } from "react";
import { joinRoom } from "../../../server/api";
import { toast } from "~/src/app/components/BaseToast";
import useUserInfo from "~/src/app/hooks/user/useUserInfo";
import { useUserLogin } from "~/src/app/hooks/user/useUserLogin";
import { RoomBoxItem } from "./RoomBoxItem";
import { motion, AnimatePresence } from "framer-motion";
import RoomCountDown from "./RoomCountDown";
import RoomBottom from "./RoomBottom";
import { formatName } from "~/src/utils/format";
import BaseNumber from "~/src/app/components/BaseNumber";
import getImageUrl from "~/src/utils/image";
import JTCSImage from "~/src/app/components/JTCSImage";

const LienBackGround = ({ children }: { children?: React.ReactNode }) => {
  return (
    <div
      className="w-[calc(100%_-_1rem)] h-full absolute top-0 border border-orange-600/30 overflow-hidden"
      style={{
        backgroundImage: `url(${getImageUrl("peakfight/room/itemBg.png")})`,
        boxShadow:
          "0 0 0.625rem rgba(255,140,0,0.2), inset 0 0 1.25rem rgba(0,0,0,0.3)",
      }}
    >
      {/* 外部发光边界 */}
      <div className="absolute -inset-[0.0625rem] bg-gradient-to-r from-orange-500/20 via-yellow-600/30 to-orange-500/20 rounded-sm -z-10"></div>

      {/* 工业废墟风格装饰层 */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-orange-900/10 to-red-900/20"></div>

      {/* 金属光泽条纹 */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-600/5 to-transparent transform skew-x-12"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-500/3 to-transparent transform -skew-x-6 translate-x-8"></div>

      {/* 增强的边缘效果 */}
      <div className="absolute top-0 left-0 w-full h-[0.1875rem] bg-gradient-to-r from-orange-600/60 via-yellow-500/80 to-orange-600/60"></div>
      <div className="absolute bottom-0 left-0 w-full h-[0.125rem] bg-gradient-to-r from-red-700/50 via-orange-600/70 to-red-700/50"></div>

      {/* 左右边缘强化 */}
      <div className="absolute left-0 top-0 w-[0.125rem] h-full bg-gradient-to-b from-orange-500/60 via-yellow-600/50 to-red-700/40"></div>
      <div className="absolute right-0 top-0 w-[0.125rem] h-full bg-gradient-to-b from-yellow-600/50 via-orange-500/60 to-orange-600/50"></div>

      {/* 角落加强点 */}

      <div className="absolute bottom-0 right-0 w-0 h-0 border-t-[0.75rem] border-t-transparent border-r-[0.75rem] border-r-red-600/70"></div>
      <div className="absolute bottom-0  left-0 w-0 h-0 border-t-[0.75rem] border-t-transparent border-l-[0.75rem] border-l-orange-500/70"></div>

      {/* 内部阴影增强立体感 */}
      <div
        className="absolute inset-0"
        style={{
          boxShadow:
            "inset 0 0.125rem 0.5rem rgba(0,0,0,0.4), inset 0 -0.125rem 0.5rem rgba(255,140,0,0.15), inset 0.125rem 0 0.375rem rgba(0,0,0,0.3), inset -0.125rem 0 0.375rem rgba(255,100,0,0.12)",
        }}
      ></div>

      {/* 细微的噪点纹理叠加 */}
      <div
        className="absolute inset-0 opacity-20 mix-blend-overlay"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 30%, rgba(255,140,0,0.1) 0.0625rem, transparent 0.0625rem),
            radial-gradient(circle at 80% 70%, rgba(255,100,0,0.08) 0.0625rem, transparent 0.0625rem),
            radial-gradient(circle at 40% 80%, rgba(200,80,0,0.06) 0.0625rem, transparent 0.0625rem)
          `,
          backgroundSize:
            "0.9375rem 0.9375rem, 1.5625rem 1.5625rem, 2.1875rem 2.1875rem",
        }}
      ></div>

      {/* 金属反光条 */}
      <div className="absolute top-1/3 left-1/4 w-1/2 h-[0.0625rem] bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent transform rotate-12"></div>
      <div className="absolute bottom-1/3 right-1/4 w-1/3 h-[0.0625rem] bg-gradient-to-r from-transparent via-orange-400/25 to-transparent transform -rotate-6"></div>
    </div>
  );
};

const PlayerStatus = ({
  data,
  state,
  nums,
  round,
  kind,
  countdown,
}: {
  data?: BetItemType;
  state: number;
  nums: number;
  round: number;
  kind: number;
  countdown: number | null;
}) => {
  const [price, setPrice] = useState<number>(0);
  useEffect(() => {
    if (state === 5 && countdown === 0) {
      // 状态为5是开箱中
      if (round === 0) {
        // 第0回合，立即清空价格，为开箱动画做准备
        setPrice(0);
      }
      const timer = setTimeout(() => {
        setPrice(
          (prevPrice) => prevPrice + (data?.open_items?.[round]?.price || 0)
        );
      }, 6000);

      return () => clearTimeout(timer);
    } else if (state === 11) {
      // 非开箱状态，显示投入金额
      setPrice(data?.open_amount || 0);
    }
  }, [round, state, data?.open_amount, data?.open_items, round, countdown]);

  return (
    <>
      {state === 3 && (
        <div className=" pt-5">
          {data ? (
            <div className="flex flex-col items-center justify-center cursor-pointer">
              <JTImage
                src={getImageUrl("peakfight/room/ready.png")}
                alt="ready"
                className="w-[5rem]  aspect-[93/89]"
              />
              <span className="text-[#c8eaea] text-xl">就绪</span>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center cursor-pointer">
              <JTImage
                src={getImageUrl("peakfight/room/addRoom.png")}
                alt="addRoom"
                className="w-[5rem] aspect-[93/89]"
              />
              <span className="text-[#c8bbb0] text-xl">加入</span>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-col items-center  w-full">
        {state !== 3 && (
          <div
            className={`${
              nums === 2 ? "w-[6.25rem]" : "w-[calc(100%_-_1.5rem)]"
            }   relative flex items-center justify-center`}
          >
            <JTCSImage
              src={getImageUrl("peakfight/room/amountBg.png")}
              alt="amountBg"
              className="w-full h-auto"
              sizes="100vw"
              width={1920}
              height={1080}
              unoptimized={true}
              priority={true}
            />
            <span
              className={`${
                nums === 2 ? "text-xs" : "text-xl"
              } text-money text-xs absolute flex items-center gap-px`}
            >
              <JTCSImage
                src={getImageUrl("header/icon2.png")}
                alt="goldIcon"
                className="w-2 h-2"
                sizes="100vw"
                width={1920}
                height={1080}
                unoptimized={true}
                priority={true}
              />
              <div className="flex flex-col">
                <BaseNumber value={Number(price.toFixed(2))} />
              </div>
            </span>
          </div>
        )}

        {state === 11 && (
          <>
            {data?.victory ? (
              <div className="flex-col flex items-center justify-center pt-4 gap-1">
                <JTCSImage
                  src={getImageUrl("peakfight/open/victory.png")}
                  alt="victory"
                  className="w-auto h-[4.8125rem]"
                  sizes="100vw"
                  width={1920}
                  height={1080}
                  unoptimized={true}
                  priority={true}
                />
                <JTImage
                  src={getImageUrl("peakfight/open/victoryNum.png")}
                  alt="victoryNum"
                  className="w-[4.6875rem] h-[1.875rem]"
                  childrenClassName="flex items-center justify-center text-sm text-[#FCC33E]"
                >
                  <span>{data?.win_amount}</span>
                </JTImage>
              </div>
            ) : (
              <div className="flex-col flex items-center justify-center pt-4 gap-1">
                <JTCSImage
                  src={getImageUrl("peakfight/open/lose.png")}
                  alt="victory"
                  className="w-auto h-[4.8125rem]"
                  sizes="100vw"
                  width={1920}
                  height={1080}
                  unoptimized={true}
                  priority={true}
                />
                <JTImage
                  src={getImageUrl("peakfight/open/loseNum.png")}
                  alt="victoryNum"
                  className="w-[4.6875rem] h-[1.875rem]"
                  childrenClassName="flex items-center justify-center text-sm text-[#9B948D]"
                >
                  <span>{data?.win_amount}</span>
                </JTImage>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
};

const PlayerInfo = ({
  data,
  state,
  nums,
  round,
  kind,
  countdown,
}: {
  data?: BetItemType;
  state: number;
  nums: number;
  round: number;
  kind: number;
  countdown: number | null;
}) => {
  return (
    <div className=" relative flex flex-col items-center">
      <div className=" relative flex items-center justify-center -translate-y-1.5 ">
        <div className="absolute z-10  flex flex-col items-center ">
          <JTCSImage
            src={getImageUrl("peakfight/open/playerBg.png")}
            alt="playerBg"
            className="w-full h-auto absolute"
            sizes="100vw"
            width={1920}
            height={1080}
            unoptimized={true}
            priority={true}
          />
          <LayeredImage
            bg={getImageUrl("header/user.png")}
            avatar={
              data?.user.profile.headicon ||
              getImageUrl("peakfight/room/addUser.png")
            }
            width="3rem"
            borderWidth="0.5rem"
            alt="user"
          />
          <span className="text-[0.625rem] text-center text-[#c8bbb0] w-[3.5rem] line-clamp-1 relative">
            {!data ? "等待中" : data.user.nick_name}
          </span>
        </div>
        <div className="w-[4.375rem] h-[5.1875rem]" />
      </div>
      <PlayerStatus
        data={data}
        state={state}
        nums={nums}
        round={round}
        kind={kind}
        countdown={countdown}
      />
    </div>
  );
};

const TeamLine = ({
  player1,
  player2,
  nums,
  state,
  addRoom,
  topRef,
  round,
  kind,
  countdown,
}: {
  player1?: BetItemType;
  player2?: BetItemType;
  nums: number;
  state: number;
  addRoom: () => void;
  topRef: RefObject<HTMLDivElement>;
  round: number;
  kind: number;
  countdown: number | null;
}) => {
  return (
    <div
      className="w-1/2 h-full relative flex justify-center items-center"
      onClick={addRoom}
    >
      <LienBackGround />
      <div className="absolute top-0 left-0 w-full h-full flex items-start justify-center -translate-y-2.5">
        <JTCSImage
          src={getImageUrl("peakfight/room/userBg2.png")}
          alt="userBg2"
          className="w-full h-[5.1875rem] absolute top-0"
          sizes="100vw"
          width={1920}
          height={1080}
          unoptimized={true}
          priority={true}
        />
        <div
          className="w-full  flex items-start justify-center relative z-10"
          ref={topRef}
        >
          <PlayerInfo
            data={player1}
            state={state}
            nums={nums}
            round={round}
            kind={kind}
            countdown={countdown}
          />
          <PlayerInfo
            data={player2}
            state={state}
            nums={nums}
            round={round}
            kind={kind}
            countdown={countdown}
          />
        </div>
      </div>
    </div>
  );
};

const ItemLine = ({
  data,
  state,
  nums,
  addRoom,
  topRef,
  round,
  kind,
  countdown,
}: {
  data?: BetItemType;
  state: number;
  nums: number;
  addRoom: () => void;
  topRef: RefObject<HTMLDivElement>;
  round: number;
  kind: number;
  countdown: number | null;
}) => {
  return (
    <div
      className=" w-full relative flex  justify-center items-start"
      onClick={addRoom}
    >
      <LienBackGround />
      <div
        className=" relative flex flex-col items-center justify-start w-full"
        ref={topRef}
      >
        <div className=" relative flex items-center justify-center -translate-y-3.5 w-full">
          <div className="absolute z-10 h-full flex flex-col items-center justify-center ">
            <JTCSImage
              src={getImageUrl("peakfight/open/playerBg.png")}
              alt="playerBg"
              className="w-full h-auto absolute"
              sizes="100vw"
              width={1920}
              height={1080}
              unoptimized={true}
              priority={true}
            />
            <LayeredImage
              bg={getImageUrl("header/user.png")}
              avatar={
                data?.user.profile.headicon ||
                getImageUrl("peakfight/room/addUser.png")
              }
              width="3rem"
              borderWidth="0.5rem"
              alt="user"
            />
            <span className="text-[0.625rem] text-center text-[#c8bbb0] w-[3.5rem] line-clamp-1 relative">
              {data?.user.nick_name || "等待"}
            </span>
          </div>
          <JTCSImage
            src={getImageUrl("peakfight/room/userBg.png")}
            alt="userBg"
            className="w-full h-[5.1875rem]"
            sizes="100vw"
            width={1920}
            height={1080}
            unoptimized={true}
            priority={true}
          />
        </div>
        <PlayerStatus
          data={data}
          state={state}
          nums={nums}
          round={round}
          kind={kind}
          countdown={countdown}
        />
      </div>
    </div>
  );
};

const RoomContent = ({
  data,
  mutate,
  currentRoundIndex,
  setCurrentRoundIndex,
  isAnimating,
  countdown,
  setCountdown,
  onRoundComplete,
}: {
  data: RoomDetailType;
  mutate: () => void;
  currentRoundIndex: number;
  setCurrentRoundIndex: (index: number) => void;
  isAnimating: boolean;
  countdown: number;
  setCountdown: (countdown: number) => void;
  onRoundComplete: () => void;
}) => {
  const { userInfo, mutate: mutateUserInfo } = useUserInfo();
  const { requireLogin } = useUserLogin();
  const topRef = useRef<HTMLDivElement>(null);
  const heightRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<{ top: string; height: string }>({
    top: "",
    height: "",
  });

  const [boxItemList, setBoxItemList] = useState<any>({
    0: [],
    1: [],
    2: [],
    3: [],
  });

  const processedRoundsRef = useRef<string[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState<boolean>(false);
  const [countdownAudioLoaded, setCountdownAudioLoaded] = useState(false);
  const countdownAudioRef = useRef<HTMLAudioElement | null>(null);

  // 收集所有需要预加载的图片URL
  const collectImageUrls = (data: RoomDetailType): string[] => {
    const urls = new Set<string>();

    // 收集rounds中所有drops的图片
    if (data.rounds) {
      data.rounds.forEach((round: any) => {
        if (round.case && round.case.drops) {
          round.case.drops.forEach((drop: any) => {
            if (drop.item_info?.icon_url) {
              urls.add(drop.item_info.icon_url);
            }
          });
        }
      });
    }

    // 收集bets中所有open_items的图片
    if (data.bets) {
      data.bets.forEach((bet: any) => {
        if (bet.open_items) {
          bet.open_items.forEach((item: any) => {
            // 根据RoomBoxItem的使用，item_info应该是单个对象
            if (item.item_info?.icon_url) {
              urls.add(item.item_info.icon_url);
            }
          });
        }
      });
    }

    return Array.from(urls);
  };

  // 图片预加载函数
  const preloadImages = (urls: string[]): Promise<void> => {
    return new Promise<void>((resolve) => {
      if (urls.length === 0) {
        resolve();
        return;
      }

      let loadedCount = 0;
      const totalCount = urls.length;

      const checkComplete = () => {
        loadedCount++;
        if (loadedCount === totalCount) {
          resolve();
        }
      };

      urls.forEach((url) => {
        const img = document.createElement("img");
        img.onload = checkComplete;
        img.onerror = checkComplete; // 即使加载失败也继续
        img.src = url;
      });
    });
  };

  // 预加载倒计时音频
  const preloadCountdownAudio = (): Promise<void> => {
    return new Promise((resolve) => {
      try {
        const audio = new Audio(
          "https://jtcsgo.oss-cn-beijing.aliyuncs.com/web/music/15ms.MP3"
        );
        audio.volume = 0.5;

        const handleLoad = () => {
          audio.removeEventListener("canplaythrough", handleLoad);
          audio.removeEventListener("error", handleError);
          countdownAudioRef.current = audio;
          setCountdownAudioLoaded(true);
          resolve();
        };

        const handleError = () => {
          audio.removeEventListener("canplaythrough", handleLoad);
          audio.removeEventListener("error", handleError);
          console.warn("倒计时音频预加载失败");
          resolve(); // 即使失败也继续
        };

        audio.addEventListener("canplaythrough", handleLoad);
        audio.addEventListener("error", handleError);
        audio.load();
      } catch (error) {
        console.warn("倒计时音频创建失败:", error);
        resolve();
      }
    });
  };

  // 播放倒计时音频
  const playCountdownAudio = () => {
    try {
      if (countdownAudioRef.current && countdownAudioLoaded) {
        // 重置音频到开始位置
        countdownAudioRef.current.currentTime = 0;
        countdownAudioRef.current.play().catch((error) => {
          console.warn("倒计时音频播放失败:", error);
        });
      }
    } catch (error) {
      console.warn("倒计时音频播放出错:", error);
    }
  };

  useEffect(() => {
    const loadAllResources = async () => {
      const imageUrls = collectImageUrls(data);
      await Promise.all([preloadImages(imageUrls), preloadCountdownAudio()]);
      setImagesLoaded(true);
    };

    if (data && data.state === 5) {
      loadAllResources();
    }
  }, [data]);

  // 重置图片加载状态
  useEffect(() => {
    if (!isAnimating) {
      setImagesLoaded(false);
    }
  }, [isAnimating]);

  // 播放音频的函数
  const playFightAudio = () => {
    try {
      const audio = new Audio(
        "https://jtcsgo.oss-cn-beijing.aliyuncs.com/web/music/fight.mp3"
      );
      audio.volume = 0.5; // 设置音量为50%
      audio.play().catch((error) => {
        console.warn("音频播放失败:", error);
      });
    } catch (error) {
      console.warn("音频创建失败:", error);
    }
  };

  useEffect(() => {
    if (isAnimating && data?.round_count_current && countdown === 0) {
      if (currentRoundIndex >= 0) {
        playFightAudio();
      }
    }
  }, [currentRoundIndex, isAnimating, data?.round_count_current, countdown]);

  useEffect(() => {
    if (
      data?.state === 5 &&
      isAnimating &&
      imagesLoaded &&
      countdownAudioLoaded
    ) {
      setCountdown(3);
      let currentCount = 3;

      // 立即播放第一次音频（数字3）
      playCountdownAudio();

      const timer = setInterval(() => {
        currentCount -= 1;
        if (currentCount > 0) {
          setCountdown(currentCount);
          // 每次数字变化时播放音频
          playCountdownAudio();
        } else {
          clearInterval(timer);
          setCountdown(0);
        }
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [data?.state, imagesLoaded, countdownAudioLoaded]);
  // 处理RoomBox动画完成后的逻辑
  const handleBoxAnimationComplete = () => {
    if (!data || !isAnimating) return;

    // 使用ref来确保每轮只处理一次
    const roundKey = `round-${currentRoundIndex}`;
    if (processedRoundsRef.current.includes(roundKey)) {
      return;
    }

    // 记录已处理的轮次
    processedRoundsRef.current.push(roundKey);

    // 更新boxItemList，触发motion.div的key更新
    const newBoxItemList = { ...boxItemList };
    if (data.max_joiner === 4) {
      Object.values(groupBets).forEach((item, index) => {
        if (item.open_items && item.open_items[currentRoundIndex]) {
          newBoxItemList[index] = [...(newBoxItemList[index] || [])];
          newBoxItemList[index].unshift(item.open_items[currentRoundIndex]);
        }
      });
    } else {
      data.bets.forEach((item, index) => {
        if (item.open_items && item.open_items[currentRoundIndex]) {
          newBoxItemList[index] = [...(newBoxItemList[index] || [])];
          newBoxItemList[index].unshift(item.open_items[currentRoundIndex]);
        }
      });
    }
    setBoxItemList(newBoxItemList);

    // 延迟一点时间让motion.div动画完成，然后通知上层组件
    setTimeout(() => {
      onRoundComplete();
    }, 1500);
  };

  // 重置处理记录当动画重新开始时
  useEffect(() => {
    if (isAnimating && currentRoundIndex === 0) {
      processedRoundsRef.current = [];
    }
  }, [isAnimating, currentRoundIndex]);

  const addRoom = async (group?: number) => {
    if (!data) return;
    let postData: { uid: string; bet_group?: string } = {
      uid: data.uid,
    };

    const isJoin = data.bets.find((item) => item.user.uid === userInfo?.uid);
    if (!userInfo) {
      toast.error("请先登录", { id: "joinRoom" });
      requireLogin();
      return;
    }

    if (isJoin) {
      toast.error("已在房间内", { id: "joinRoom" });
      return;
    }
    let groupData: string[][] = [[], []];
    // 组队模式加入
    if (data.bet_group_kind !== 1) {
      if (group === 1 || group === 0) {
        groupData[group].push(userInfo?.uid);
        postData.bet_group = JSON.stringify(groupData);
      }
    }

    try {
      const res = await joinRoom(postData);
      if (res.code === 0) {
        mutateUserInfo();
        toast.success("加入成功", { id: "joinRoom" });
        mutate();
      }
    } catch (error) {
      toast.error("加入失败", { id: "joinRoom" });
    }
  };

  useEffect(() => {
    if (topRef.current && heightRef.current) {
      setStyle({
        top: `${topRef.current.offsetHeight + 10}px`,
        height: `${
          heightRef.current.clientHeight - topRef.current.offsetHeight - 12
        }px`,
      });
    }
  }, [data, topRef.current, heightRef.current]);
  const isPlayer = useMemo(() => {
    return data?.bets.find((item) => item.user.uid === userInfo?.uid);
  }, [data, userInfo]);

  useEffect(() => {
    if (!data) return;
    // 只有在非动画状态时才初始化boxItemList
    if (!isAnimating && data.state === 11) {
      const newBoxItemList: { [key: number]: any[] } = {
        0: [],
        1: [],
        2: [],
        3: [],
      };
      if (data.max_joiner === 4) {
        Object.values(groupBets).forEach((item, index) => {
          newBoxItemList[index] = item.open_items || [];
        });
      } else {
        data.bets.forEach((item, index) => {
          newBoxItemList[index] = item.open_items || [];
        });
      }
      setBoxItemList(newBoxItemList);
    }
  }, [data, isAnimating]);
  //解析组队模式
  const groupBets = useMemo(() => {
    const defaultBets = {
      0: data?.bets[0],
      1: data?.bets[1],
      2: data?.bets[2],
      3: data?.bets[3],
    };

    if (data?.bet_group_kind !== 2 || !data.bet_group) {
      return defaultBets;
    }

    try {
      const betGroup = JSON.parse(data.bet_group);

      if (
        !Array.isArray(betGroup) ||
        betGroup.length < 2 ||
        !Array.isArray(betGroup[0]) ||
        !Array.isArray(betGroup[1])
      ) {
        return defaultBets;
      }

      const teamA_uids: string[] = betGroup[0];
      const teamB_uids: string[] = betGroup[1];

      const teamAPlayers = data.bets.filter((bet) =>
        teamA_uids.includes(bet.user.uid)
      );
      const teamBPlayers = data.bets.filter((bet) =>
        teamB_uids.includes(bet.user.uid)
      );

      return {
        0: teamAPlayers[0],
        1: teamAPlayers[1],
        2: teamBPlayers[0],
        3: teamBPlayers[1],
      };
    } catch (error) {
      return defaultBets;
    }
  }, [data]);
  if (data)
    return (
      <>
        <div className=" w-full flex justify-center  relative h-[calc(var(--vh,1vh)*100-15rem)] mt-4 ">
          <div ref={heightRef} className="w-full h-full flex ">
            {data.max_joiner === 4 ? (
              <>
                <TeamLine
                  player1={groupBets[0]}
                  player2={groupBets[1]}
                  nums={data.max_joiner}
                  state={data.state}
                  addRoom={() => {
                    addRoom(0);
                  }}
                  topRef={topRef}
                  round={currentRoundIndex}
                  kind={data.kind}
                  countdown={countdown}
                />
                <TeamLine
                  player1={groupBets[2]}
                  player2={groupBets[3]}
                  nums={data.max_joiner}
                  state={data.state}
                  addRoom={() => {
                    addRoom(1);
                  }}
                  topRef={topRef}
                  round={currentRoundIndex}
                  kind={data.kind}
                  countdown={countdown}
                />
              </>
            ) : (
              Array.from({ length: data.max_joiner }).map((item, index) => (
                <ItemLine
                  key={index}
                  data={data.bets[index]}
                  state={data.state}
                  nums={data.max_joiner}
                  addRoom={() => {
                    if (!data.bets[index]) addRoom();
                  }}
                  topRef={topRef}
                  round={currentRoundIndex}
                  kind={data.kind}
                  countdown={countdown}
                />
              ))
            )}
          </div>

          {data.state !== 3 && (
            <div
              className={`absolute w-full  `}
              style={{
                top: style.top,
              }}
            >
              {/* 倒计时显示 */}
              {countdown !== 0 && data.state === 5 ? (
                <RoomCountDown count={countdown} />
              ) : isAnimating && data.state === 5 ? (
                <div className=" relative w-full h-[9.25rem]">
                  <JTCSImage
                    src={
                      data.max_joiner === 3
                        ? getImageUrl("peakfight/room/openBg2.png")
                        : getImageUrl("peakfight/room/openBg.png")
                    }
                    alt="openBg"
                    className="w-full h-full absolute"
                    sizes="100vw"
                    width={1920}
                    height={1080}
                    unoptimized={true}
                    priority={true}
                  />
                  <JTCSImage
                    src={getImageUrl("peakfight/open/line.png")}
                    alt="line"
                    className="w-full h-auto absolute z-10 top-1/2 translate-y-[-50%]"
                    sizes="100vw"
                    width={1920}
                    height={1080}
                    unoptimized={true}
                    priority={true}
                  />
                  <div
                    className={`relative w-full h-full grid items-center`}
                    style={{
                      gridTemplateColumns: `repeat(${data.max_joiner},1fr)`,
                    }}
                  >
                    {data.bets?.map((item, index) => (
                      <div key={index}>
                        {data.rounds && (
                          <RoomBox
                            key={`roombox-${index}`}
                            data={item.open_items?.[currentRoundIndex]}
                            rounds={data.rounds?.[currentRoundIndex]}
                            onAnimationComplete={handleBoxAnimationComplete}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
              {data.state === 5 && (
                <RoomBottom data={isPlayer ? false : true} />
              )}
              <div
                className={`relative w-full h-full grid items-center mt-2`}
                style={{
                  gridTemplateColumns: `repeat(${data.max_joiner},1fr)`,
                }}
              >
                {data.bets.map((bet, index) => (
                  <div
                    key={index}
                    className={`flex flex-col items-center overflow-y-auto gap-1 no-scrollbar transition-all duration-300`}
                    style={{
                      height: `calc(${style.height} - ${
                        data.state === 5 ? "9.25rem" : "0.625rem"
                      })`,
                    }}
                  >
                    <motion.div
                      key={`list-${index}-${boxItemList[index]?.length || 0}`}
                      initial={data.state === 5 ? { y: "-3.125rem" } : false}
                      animate={
                        data.state === 5
                          ? {
                              y: 0,
                              transition: {
                                duration: 0.5,
                                ease: "easeOut",
                              },
                            }
                          : {}
                      }
                      className="flex flex-col gap-1"
                    >
                      {boxItemList &&
                        boxItemList[index].map((item: any, i: number) => (
                          <div className="flex flex-col" key={i}>
                            <RoomBoxItem data={item} />
                            <JTImage
                              src={getImageUrl("peakfight/open/boxBottom.png")}
                              alt="boxBottom"
                              className="w-full h-[1.75rem]"
                              childrenClassName=" flex flex-col items-center justify-center"
                            >
                              <span className="text-white text-[0.625rem] leading-3 w-[4.6875rem] line-clamp-1 text-center">
                                {formatName(item.item_info.market_name_cn).name}
                              </span>
                              <span className="text-money text-[0.625rem] leading-[0.5rem] flex items-center gap-0.5">
                                <JTImage
                                  src={getImageUrl("header/icon2.png")}
                                  alt="GoldIcon"
                                  className="w-[0.625rem] h-[0.625rem]"
                                />
                                {item.kind === 2
                                  ? item.turbo_price
                                  : item.kind === 3
                                  ? item.fly_price
                                  : item.price}
                              </span>
                            </JTImage>
                          </div>
                        ))}
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </>
    );
};
export default RoomContent;
