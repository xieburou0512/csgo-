"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { useUserHeight } from "../../hooks/useUserHeight";
import Link from "next/link";
import { useUserLogin } from "../../hooks/user/useUserLogin";
import { useRouter } from "next/navigation";
import getImageUrl, { getAssetUrl } from "~/src/utils/image";
import { toast } from "../../components/BaseToast";
import JTCSImage from "../../components/JTCSImage";
const MotionImage = motion(Image);

const leftVariants4 = {
  rest: {
    left: "-0.25rem",
  },
  hover: {
    left: "0rem",
    transition: {
      rotate: { duration: 0.2, ease: "easeOut" },
      left: { duration: 0.2, ease: "easeOut", delay: 0.2 },
    },
  },
};

const rightVariants4 = {
  rest: {
    rotate: 4,
    right: "0rem",
  },
  hover: {
    rotate: 0,
    right: "0.625rem",
    transition: {
      rotate: { duration: 0.2, ease: "easeOut" },
      right: { duration: 0.2, ease: "easeOut", delay: 0.2 },
    },
  },
};

const leftVariants3 = {
  rest: {
    rotate: -2,
    left: "-0.25rem",
  },
  hover: {
    rotate: 0,
    left: "0rem",
    transition: {
      rotate: { duration: 0.2, ease: "easeOut" },
      left: { duration: 0.2, ease: "easeOut", delay: 0.2 },
    },
  },
};

const rightVariants3 = {
  rest: {
    rotate: 2,
    right: "0rem",
  },
  hover: {
    rotate: 0,
    right: "0.625rem",
    transition: {
      rotate: { duration: 0.2, ease: "easeOut" },
      right: { duration: 0.2, ease: "easeOut", delay: 0.2 },
    },
  },
};

const leftVariants2 = {
  rest: {
    rotate: 2,
    left: "-0.25rem",
  },
  hover: {
    rotate: 0,
    left: "0rem",
    transition: {
      rotate: { duration: 0.2, ease: "easeOut" },
      left: { duration: 0.2, ease: "easeOut", delay: 0.2 },
    },
  },
};

const rightVariants2 = {
  rest: {
    rotate: -2,
    right: "0rem",
  },
  hover: {
    rotate: 0,
    right: "0.625rem",
    transition: {
      rotate: { duration: 0.2, ease: "easeOut" },
      right: { duration: 0.2, ease: "easeOut", delay: 0.2 },
    },
  },
};

const leftVariants1 = {
  rest: {
    left: "-0.25rem",
  },
  hover: {
    left: "0rem",
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

const rightVariants1 = {
  rest: {
    right: "0rem",
  },
  hover: {
    right: "0.625rem",
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

const MenuTag = () => {
  const [isTapped1, setIsTapped1] = useState(false);
  const [isTapped2, setIsTapped2] = useState(false);
  const [isTapped3, setIsTapped3] = useState(false);
  const [isTapped4, setIsTapped4] = useState(false);
  const [isTapped5, setIsTapped5] = useState(false);
  const [isTapped6, setIsTapped6] = useState(false);
  const { userHeight } = useUserHeight();
  const { requireLogin } = useUserLogin();
  const router = useRouter();
  return (
    <div
      className="flex w-full flex-col mt-5 overflow-y-auto gap-y-1 px-4"
      style={{
        height: `calc(${userHeight}px - 21.375rem)`,
      }}
    >
      <Link
        href="/openBox/list"
        onClick={(e) => {
          if (!requireLogin()) {
            e.preventDefault();
            return;
          }
          e.preventDefault();
          setIsTapped1(true);
          setTimeout(() => {
            router.push("/openBox/list");
          }, 400);
        }}
      >
        <motion.div variants={itemVariants}>
          <motion.div
            className="relative cursor-pointer flex items-center"
            initial="rest"
            whileHover="hover"
            animate={isTapped2 ? "hover" : "rest"}
            onTap={() => {
              setIsTapped1(!isTapped1);
            }}
          >
            <motion.div className=" relative" variants={leftVariants1}>
              <MotionImage
                src={getImageUrl("home/left1.png")}
                alt="Left1"
                width={1920}
                height={1080}
                unoptimized={true} 
                sizes="100vw"
                className="w-[13.125rem] h-auto relative"
              />
              <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center">
                <span
                  className=" text-2xl text-transparent bg-clip-text
                bg-shimmer-gradient
                bg-200% animate-text-shimmer
                drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]"
                >
                  一发入魂
                </span>
                <span
                  className="text-white font-normal font-stencil text-xs
                [text-shadow:0_0_8px_rgba(78, 225, 238, 0.7)]"
                >
                  ONE TAP
                </span>
              </div>
            </motion.div>

            <motion.div className=" relative" variants={rightVariants1}>
              <MotionImage
                src={getImageUrl("home/right1.png")}
                alt="Right1"
                width={1920}
                height={1080}
                unoptimized={true} 
                sizes="100vw"
                className="w-[8.75rem] h-auto relative"
              />
              <JTCSImage
                src={getImageUrl("home/right1_1.png")}
                alt="Right1_1"
                width={1920}
                height={1080}
                unoptimized={true} 
                sizes="100vw"
                className="w-full h-full  absolute left-0 top-0"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </Link>

      <Link
        href="/peakfight"
        onClick={(e) => {
          if (!requireLogin()) {
            e.preventDefault();
            return;
          }
          e.preventDefault();
          setIsTapped1(true);
          setTimeout(() => {
            router.push("/peakfight");
          }, 400);
        }}
      >
        <motion.div variants={itemVariants}>
          <motion.div
            className="relative py-2 cursor-pointer flex items-center"
            initial="rest"
            whileHover="hover"
            animate={isTapped4 ? "hover" : "rest"}
            onTap={() => {
              setIsTapped4(!isTapped4);
            }}
          >
            <motion.div className=" relative" variants={leftVariants4}>
              <MotionImage
                src={getImageUrl("home/left4.png")}
                alt="Left4"
                width={1920}
                height={1080}
                unoptimized={true} 
                sizes="100vw"
                className="w-[13.125rem] h-auto relative"
              />
              <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center">
                <span
                  className=" text-2xl text-transparent bg-clip-text
                bg-shimmer-gradient4
                bg-200% animate-text-shimmer
                drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]"
                >
                  巅峰对决
                </span>
                <span
                  className="text-white font-normal font-stencil text-xs
                [text-shadow:0_0_8px_rgba(186,254,224,0.7)]"
                >
                  ONE BY ONE
                </span>
              </div>
            </motion.div>
            <motion.div className=" relative" variants={rightVariants4}>
              <MotionImage
                src={getImageUrl("home/right4.png")}
                alt="Right4"
                width={1920}
                height={1080}
                unoptimized={true} 
                sizes="100vw"
                className="w-[8.75rem] h-auto relative"
              />
              <JTCSImage
                src={getImageUrl("home/right4_1.png")}
                alt="Right4_1"
                width={1920}
                height={1080}
                unoptimized={true} 
                sizes="100vw"
                className="w-auto h-full  absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </Link>
      <Link
        href="/roll"
        onClick={(e) => {
          if (!requireLogin()) {
            e.preventDefault();
            return;
          }
          e.preventDefault();
          setIsTapped5(true);
          setTimeout(() => {
            router.push("/roll");
          }, 400);
        }}
      >
        <motion.div variants={itemVariants}>
          <motion.div
            className="relative py-2 cursor-pointer flex items-center"
            initial="rest"
            whileHover="hover"
            animate={isTapped5 ? "hover" : "rest"}
            onTap={() => {
              setIsTapped5(!isTapped5);
            }}
          >
            <motion.div className=" relative" variants={leftVariants4}>
              <MotionImage
                src={getImageUrl("home/left5.png")}
                alt="Left5"
                width={1920}
                height={1080}
                unoptimized={true} 
                sizes="100vw"
                className="w-[13.125rem] h-auto relative"
              />
              <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center">
                <span
                  className=" text-2xl text-transparent bg-clip-text
                bg-shimmer-gradient4
                bg-200% animate-text-shimmer
                drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]"
                >
                  ROLL房
                </span>
                <span
                  className="text-white font-normal font-stencil text-xs
                [text-shadow:0_0_8px_rgba(186,254,224,0.7)]"
                >
                  ROLL ROOM
                </span>
              </div>
            </motion.div>
            <motion.div className=" relative" variants={rightVariants4}>
              <MotionImage
                src={getImageUrl("home/right5.png")}
                alt="Right5"
                width={1920}
                height={1080}
                unoptimized={true} 
                sizes="100vw"
                className="w-[8.75rem] h-auto relative"
              />
              <JTCSImage
                src={getImageUrl("home/right5_1.png")}
                alt="Right5_1"
                width={1920}
                height={1080}
                unoptimized={true} 
                sizes="100vw"
                className="w-auto h-[2.625rem]  absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </Link>
      <Link
        href="/"
        onClick={(e) => {
          if (!requireLogin()) {
            e.preventDefault();
            return;
          }
          if(process.env.NEXT_PUBLIC_ENV === "production"){
            return toast.error("功能暂未开放，敬请期待", { id: "create_room" });
          }
          e.preventDefault();
          setIsTapped6(true);
          setTimeout(() => {
            router.push("/roll");
          }, 400);
        }}
      >
        <motion.div variants={itemVariants}>
          <motion.div
            className="relative py-2 cursor-pointer flex items-center"
            initial="rest"
            whileHover="hover"
            animate={isTapped6 ? "hover" : "rest"}
            onTap={() => {
              setIsTapped6(!isTapped6);
            }}
          >
            <motion.div className=" relative" variants={leftVariants4}>
              <MotionImage
                src={getImageUrl("home/left6.png")}
                alt="Left6"
                width={1920}
                height={1080}
                unoptimized={true} 
                sizes="100vw"
                className="w-[13.125rem] h-auto relative"
              />
              <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center">
                <span
                  className=" text-2xl text-transparent bg-clip-text
                bg-shimmer-gradient4
                bg-200% animate-text-shimmer
                drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]"
                >
                  秘境争夺
                </span>
                <span
                  className="text-white font-normal font-stencil text-xs
                [text-shadow:0_0_8px_rgba(186,254,224,0.7)]"
                >
                  MYSTERY BATTLE
                </span>
              </div>
            </motion.div>
            <motion.div className=" relative" variants={rightVariants4}>
              <MotionImage
                src={getImageUrl("home/right6.png")}
                alt="Right6"
                width={1920}
                height={1080}
                unoptimized={true} 
                sizes="100vw"
                className="w-[8.75rem] h-auto relative"
              />
              <JTCSImage
                src={getImageUrl("home/right6_1.png")}
                alt="Right6_1"
                width={1920}
                height={1080}
                unoptimized={true} 
                sizes="100vw"
                className="w-auto h-[3.5rem]  absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </Link>
      <motion.div variants={itemVariants} onClick={()=>{
        if(process.env.NEXT_PUBLIC_ENV === "production"){
          return toast.error("功能暂未开放，敬请期待", { id: "create_room" });
        }
      }}>
        <motion.div
          className="relative py-2 cursor-pointer flex items-center"
          initial="rest"
          whileHover="hover"
          animate={isTapped2 ? "hover" : "rest"}
          onTap={() => {
            setIsTapped2(!isTapped2);
          }}
        >
          <motion.div className=" relative" variants={leftVariants2}>
            <MotionImage
                src={getImageUrl("home/left2.png")}
              alt="Left2"
              width={1920}
              height={1080}
              unoptimized={true} 
              sizes="100vw"
              className="w-[13.125rem] h-auto relative"
            />
            <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center">
              <span
                className=" text-2xl text-transparent bg-clip-text
                bg-shimmer-gradient2
                bg-200% animate-text-shimmer
                drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]"
              >
                拆箱之王
              </span>
              <span
                className="text-white font-normal font-stencil text-xs
                [text-shadow:0_0_8px_rgba(241,239,189,0.7)]"
              >
                PASSWORD:7355608
              </span>
            </div>
          </motion.div>
          <motion.div className=" relative" variants={rightVariants2}>
            <MotionImage
              src={getImageUrl("home/right2.png")}
              alt="Right2"
              width={1920}
              height={1080}
              unoptimized={true} 
              sizes="100vw"
              className="w-[8.75rem] h-auto relative"
            />
            <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center">
              <JTCSImage
                src={getImageUrl("home/right2_1.png")}
                alt="Right2_1"
                width={1920}
                height={1080}
                unoptimized={true} 
                sizes="100vw"
                className="h-[5.625rem] w-auto  "
              />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
      <motion.div variants={itemVariants} onClick={()=>{
         if(process.env.NEXT_PUBLIC_ENV === "production"){
          return toast.error("功能暂未开放，敬请期待", { id: "create_room" });
        }
      }}>
        <motion.div
          className="relative py-2 cursor-pointer flex items-center"
          initial="rest"
          whileHover="hover"
          animate={isTapped3 ? "hover" : "rest"}
          onTap={() => {
            setIsTapped3(!isTapped3);
          }}
        >
          <motion.div className=" relative" variants={leftVariants3}>
            <MotionImage
              src={getImageUrl("home/left3.png")}
              alt="Left3"
              width={1920}
              height={1080}
              unoptimized={true} 
              sizes="100vw"
              className="w-[13.125rem] h-auto relative"
            />
            <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center">
              <span
                className=" text-2xl text-transparent bg-clip-text
                bg-shimmer-gradient3
                bg-200% animate-text-shimmer
                drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]"
              >
                夺冠之路
              </span>
              <span
                className="text-white font-normal font-stencil text-xs
                [text-shadow:0_0_8px_rgba(255,142,142,0.7)]"
              >
                MAJOR CHAMPION
              </span>
            </div>
          </motion.div>
          <motion.div className=" relative" variants={rightVariants3} >
            <MotionImage
              src={getImageUrl("home/right3.png")}
              alt="Right3"
              width={1920}
              height={1080}
              unoptimized={true} 
              sizes="100vw"
              className="w-[8.75rem] h-auto relative"
            />
            <JTCSImage
              src={getImageUrl("home/right3_1.png")}
              alt="Right3_1"
              width={1920}
              height={1080}
              unoptimized={true} 
              sizes="100vw"
              className="w-auto h-full  absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default MenuTag;
