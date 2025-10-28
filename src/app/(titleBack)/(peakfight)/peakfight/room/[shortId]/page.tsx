"use client";
import { useEffect, useState } from "react";
import useRoomDetail from "../../../hooks/useRoomDetail";
import RoomBottom from "../components/RoomBottom";
import RoomContent from "../components/RoomContent";
import RoomHeader from "../components/RoomHeader";

const RoomPage = () => {
  const { data, isLoading, error, mutate } = useRoomDetail();
  const [currentRoundIndex, setCurrentRoundIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [countdown, setCountdown] = useState<number >(3);
  // 处理动画开始的逻辑
  useEffect(() => {
    if (data?.state === 5 && data.rounds && data.round_count_current > 0) {
      setIsAnimating(true);
      setCurrentRoundIndex(0);
    } else {
      setIsAnimating(false);
      if (data && data.round_count_current > 0) {
        setCurrentRoundIndex(data.round_count_current - 1);
      } else {
        setCurrentRoundIndex(0);
      }
    }
  }, [data?.state, data?.rounds, data?.round_count_current]);

  // 处理单轮动画完成后的逻辑
  const handleRoundComplete = () => {
    if (!data || !isAnimating) return;
    
    const nextRoundIndex = currentRoundIndex + 1;
    
    if (nextRoundIndex < data.round_count_current) {
      // 还有下一轮，继续动画
      setCurrentRoundIndex(nextRoundIndex);
    } else {
      // 所有轮次完成
      setIsAnimating(false);
      setCurrentRoundIndex(data.round_count_current - 1);
      // 延迟更新数据
      setTimeout(() => {
        mutate();
      }, 500);
    }
  };

  if (!data) return null;
  return (
    <>
      <RoomHeader data={data} currentRoundIndex={currentRoundIndex} />
      <RoomContent
        data={data}
        mutate={mutate}
        currentRoundIndex={currentRoundIndex}
        setCurrentRoundIndex={setCurrentRoundIndex}
        isAnimating={isAnimating}
        onRoundComplete={handleRoundComplete}
        countdown={countdown}
        setCountdown={setCountdown}
      />
    </>
  );
};
export default RoomPage;
