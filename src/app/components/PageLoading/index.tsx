"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import getImageUrl from "~/src/utils/image";
import JTCSImage from "../JTCSImage";


const PageLoading = () => {
  const [loading, setLoading] = useState(true);
  const [isFinished, setIsFinished] = useState(false);
  const [isInitialAnimation, setIsInitialAnimation] = useState(true);
  const pathname = usePathname();
  const isInitialMount = useRef(true);
  const [animationKey, setAnimationKey] = useState(0);

  useEffect(() => {
    // 动画逻辑
    const initial = isInitialMount.current;
    setIsInitialAnimation(initial);
    setIsFinished(false);
    setLoading(true);
    setAnimationKey((prevKey) => prevKey + 1);

    const duration = initial ? 3000 : 0;
    const timer = setTimeout(() => {
      setLoading(false);
      if (initial) isInitialMount.current = false;
    }, duration);


    return () => clearTimeout(timer);
  }, [pathname]);

  const onAnimationEnd = () => {
    if (!loading) {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    return null;
  }

  if (process.env.NODE_ENV === "development") {
    return null;
  }

  if (isInitialAnimation ) {
    return (
      <motion.div
        className="absolute inset-0 z-[999] flex items-center justify-center"
        initial={{ opacity: 1 }}
        animate={{ opacity: loading ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        onAnimationComplete={onAnimationEnd}
      >
        <div className=" w-full flex flex-col items-center justify-center h-full gap-y-10">
          <JTCSImage
            src={getImageUrl("background/loadingBg.png")}
            alt="loading"
            width={1920}
            height={1080}
            className="absolute inset-0"
            sizes="100vw"
            unoptimized={true}
            priority
          />
          <JTCSImage
            src={getImageUrl("background/loadingTitle.png")}
            alt="loading"
            width={1920}
            height={1080}
            className="w-full h-auto relative"
            sizes="100vw"
            unoptimized={true}
            priority
          />
          <JTCSImage
            src={getImageUrl("logoBig.png")}
            alt="logo"
            width={1920}
            height={1080}
            className="w-[7.375rem] h-auto relative"
            sizes="100vw"
            unoptimized={true}
            priority
          />
          <div className=" relative w-full mt-auto flex flex-col items-center justify-center overflow-hidden">
            <motion.div
              key={animationKey}
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              transition={{
                duration: 3,
                ease: "linear",
              }}
              className="w-full h-auto absolute"
            >
              <JTCSImage
                src={getImageUrl("background/loadingLine.png")}
                alt="loading"
                width={1920}
                height={1080}
                className="w-full h-auto "
                sizes="100vw"
                unoptimized={true}
                priority
              />
            </motion.div>
            <JTCSImage
              src={getImageUrl("background/loadingBgs.png")}
              alt="loading"
              width={1920}
              height={1080}
              className="w-full h-auto relative"
              sizes="100vw"
              unoptimized={true}
              priority
            />
          </div>
        </div>
      </motion.div>
    );
  } else {
    return (
      <div className="absolute inset-0 z-[999]">
        <div className="absolute inset-0 z-10 flex w-full h-full overflow-hidden">
          <motion.div
            key={animationKey}
            initial={{ x: "0" }}
            animate={{ x: "-100%" }}
            transition={{
              duration: 1,
              ease: "easeInOut",
              delay: 1,
            }}
            onAnimationComplete={onAnimationEnd}
            className="w-1/2 h-full relative"
          >
            <JTCSImage
              src={getImageUrl("background/loadingLeft.png")}
              alt="loading"
              width={1920}
              height={1080}
              className="object-cover"
              sizes="100vw"
              unoptimized={true}
              priority
              fill
            />
            <motion.div
              key={animationKey}
              initial={{ rotate: 0 }}
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 1,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: "right" }}
              className="absolute inset-0 z-10 flex items-center justify-end w-full h-full overflow-hidden"
            >
              <JTCSImage
                src={getImageUrl("background/lockLeft.png")}
                alt="lock"
                width={1920}
                height={1080}
                className="h-[8.4375rem] w-auto"
                sizes="100vw"
                unoptimized={true}
                priority
              />
            </motion.div>
          </motion.div>
          <motion.div
            key={animationKey}
            initial={{ x: "0" }}
            animate={{ x: "100%" }}
            transition={{
              duration: 1,
              ease: "easeInOut",
              delay: 1,
            }}
            className="w-1/2 h-full relative"
          >
            <JTCSImage
              src={getImageUrl("background/loadingRight.png")}
              alt="loading"
              width={1920}
              height={1080}
              className="object-cover"
              sizes="100vw"
              unoptimized={true}
              priority
              fill
            />
            <motion.div
              key={animationKey}
              initial={{ rotate: 0 }}
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 1,
                ease: "easeInOut",
          
              }}
              style={{ transformOrigin: "left" }}
              className="absolute inset-0 z-10 flex items-center justify-start w-full h-full overflow-hidden"
            >
              <JTCSImage
                src={getImageUrl("background/lockRight.png")}
                alt="lock"
                width={1920}
                height={1080}
                className="h-[8.4375rem] w-auto"
                sizes="100vw"
                unoptimized={true}
                priority
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    );
  }
};
export default PageLoading;
