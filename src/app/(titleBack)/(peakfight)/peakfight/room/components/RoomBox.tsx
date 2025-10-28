'use client'
import { BoxRecentResponse } from "~/src/app/(titleBack)/openBox/server/type";
import { OpenItemType, RoundItemType } from "../../../server/type";

import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import { RoomBoxItem } from "./RoomBoxItem";


const RoomBox = ({
  data,
  rounds,
  onAnimationComplete,
}: {
  data: OpenItemType;
  rounds: RoundItemType;
  onAnimationComplete?: () => void;
}) => {
  const controls = useAnimation();

  const containerHeightRem = 7.0625;
  const itemHeightRem = 2.8125;
  const gapRem = 0.25;
  const totalItemHeightRem = itemHeightRem + gapRem;
  const drops = rounds.case.drops;
  const repeatedDrops = Array(20)
    .fill(drops)
    .flat()
    .map((item, index) => ({ ...item, uniqueId: `drop-${index}` }));

  const finalData = { ...data, uniqueId: "final-data" };
  const finalItemIndex = repeatedDrops.length;
  const trailingDrops = drops
    .slice(0, 5)
    .map((item, index) => ({ ...item, uniqueId: `trailing-${index}` }));
  const displayItems = [...repeatedDrops, finalData, ...trailingDrops];

  const finalY =
    containerHeightRem / 2 -
    itemHeightRem / 2 -
    finalItemIndex * totalItemHeightRem;

  useEffect(() => {
    const runAnimation = async () => {
      // 重置位置
      controls.set({ y: "0rem" });
      // 开始动画，确保时间为6秒
      await controls.start({
        y: `${finalY}rem`,
        transition: { duration: 6, ease: [0.16, 1, 0.3, 1] },
      });
      // 动画完成后立即回调
      onAnimationComplete?.();
    };
    
    if (data && rounds) {
      runAnimation();
    }
  }, [data?.id, rounds?.id]); 

  return (
    <div className="w-full h-[7.0625rem] overflow-hidden relative">
      <motion.div
        className="flex flex-col items-center gap-1"
        animate={controls}
      >
        {displayItems.map((item) => (
          <RoomBoxItem key={item.uniqueId} data={item} />
        ))}
      </motion.div>
    </div>
  );
};
export default RoomBox;
