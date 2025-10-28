import JTImage from "~/src/app/components/JTImage";
import { formatDate } from "~/src/utils/format";
import { useCountDown } from "ahooks";
import { useMemo, useState, useEffect, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import getImageUrl from "~/src/utils/image";

// 使用memo的时间数字组件
const TimeDigit = memo(
  ({
    digit,
    official,
    shouldAnimate,
  }: {
    digit: string;
    official: number;
    shouldAnimate: boolean;
  }) => {
    // 数字翻转动画变体
    const digitVariants = {
      initial: {
        rotateX: shouldAnimate ? -90 : 0,
        opacity: shouldAnimate ? 0 : 1,
      },
      animate: {
        rotateX: 0,
        opacity: 1,
        transition: shouldAnimate
          ? {
              type: "spring",
              stiffness: 400,
              damping: 25,
              duration: 0.6,
            }
          : { duration: 0 },
      },
      exit: {
        rotateX: shouldAnimate ? 90 : 0,
        opacity: shouldAnimate ? 0 : 1,
        transition: shouldAnimate
          ? {
              duration: 0.3,
            }
          : { duration: 0 },
      },
    };

    return (
      <div
        style={{
          // perspective: "62.5rem",
          // transformStyle: "preserve-3d",
        }}
      >
        <JTImage
          src={official === 2 ? getImageUrl('roll/detail/timeItem.png') : getImageUrl('roll/detail/timeItem2.png')}
          alt="timeItem"
          className="w-[1.8125rem] h-[2.6875rem] relative overflow-hidden"
          childrenClassName="font-stencil flex items-center justify-center text-2xl"
        >
          {shouldAnimate ? (
            <AnimatePresence mode="wait">
              <motion.span
                key={digit}
                variants={digitVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="absolute inset-0 flex items-center justify-center"
              >
                {digit}
              </motion.span>
            </AnimatePresence>
          ) : (
            <span className="absolute inset-0 flex items-center justify-center">
              {digit}
            </span>
          )}
        </JTImage>
      </div>
    );
  }
);

TimeDigit.displayName = "TimeDigit";

const RoleCouwn = ({
  date,
  official,
  state,
  is_joiner,
}: {
  date: string;
  official: number;
  state: number;
  is_joiner: boolean;
}) => {
  // 计算目标时间戳
  const targetTime = useMemo(() => {
    return new Date(date).getTime();
  }, [date]);

  // 使用 ahooks 的 useCountDown
  const [countdown] = useCountDown({
    targetDate: targetTime,
  });

  // 计算剩余的天、小时、分钟、秒
  const timeLeft = useMemo(() => {
    if (countdown <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    const days = Math.floor(countdown / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (countdown % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((countdown % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((countdown % (1000 * 60)) / 1000);

    return {
      days: Math.max(0, days),
      hours: Math.max(0, hours),
      minutes: Math.max(0, minutes),
      seconds: Math.max(0, seconds),
    };
  }, [countdown]);

  // 格式化数字，确保两位数显示
  const formatNumber = (num: number) => {
    return num.toString().padStart(2, "0");
  };

  // 获取数字的每一位
  const getDigits = (num: number) => {
    const formatted = formatNumber(num);
    return [formatted[0], formatted[1]];
  };

  const [dayTen, dayOne] = getDigits(timeLeft.days);
  const [hourTen, hourOne] = getDigits(timeLeft.hours);
  const [minuteTen, minuteOne] = getDigits(timeLeft.minutes);
  const [secondTen, secondOne] = getDigits(timeLeft.seconds);

  // 跟踪上一次的数字值
  const [prevDigits, setPrevDigits] = useState({
    dayTen,
    dayOne,
    hourTen,
    hourOne,
    minuteTen,
    minuteOne,
    secondTen,
    secondOne,
  });

  // 跟踪哪些数字应该有动画
  const [shouldAnimate, setShouldAnimate] = useState({
    dayTen: false,
    dayOne: false,
    hourTen: false,
    hourOne: false,
    minuteTen: false,
    minuteOne: false,
    secondTen: false,
    secondOne: false,
  });

  // 检测变化并设置动画状态
  useEffect(() => {
    const currentDigits = {
      dayTen,
      dayOne,
      hourTen,
      hourOne,
      minuteTen,
      minuteOne,
      secondTen,
      secondOne,
    };

    const newAnimationState = {
      dayTen: prevDigits.dayTen !== dayTen,
      dayOne: prevDigits.dayOne !== dayOne,
      hourTen: prevDigits.hourTen !== hourTen,
      hourOne: prevDigits.hourOne !== hourOne,
      minuteTen: prevDigits.minuteTen !== minuteTen,
      minuteOne: prevDigits.minuteOne !== minuteOne,
      secondTen: prevDigits.secondTen !== secondTen,
      secondOne: prevDigits.secondOne !== secondOne,
    };

    setShouldAnimate(newAnimationState);
    setPrevDigits(currentDigits);

    // 动画完成后重置动画状态
    const timer = setTimeout(() => {
      setShouldAnimate({
        dayTen: false,
        dayOne: false,
        hourTen: false,
        hourOne: false,
        minuteTen: false,
        minuteOne: false,
        secondTen: false,
        secondOne: false,
      });
    }, 1000);

    return () => clearTimeout(timer);
  }, [
    dayTen,
    dayOne,
    hourTen,
    hourOne,
    minuteTen,
    minuteOne,
    secondTen,
    secondOne,
  ]);

  return (
    <JTImage
      src={official === 2 ? getImageUrl('roll/detail/timeBg.png') : getImageUrl('roll/detail/timeBg2.png')}
      alt="timeBg"
      className="w-full h-[7.75rem] flex-shrink-0"
      childrenClassName="flex flex-col items-center pt-2"
    >
      <span className="text-xs">{formatDate(date)} 开奖</span>
      {state !== 11 && (
        <div className="flex items-center gap-0 pt-5">
          {/* 天数 */}
          <TimeDigit
            digit={dayTen}
            official={official}
            shouldAnimate={shouldAnimate.dayTen}
          />
          <TimeDigit
            digit={dayOne}
            official={official}
            shouldAnimate={shouldAnimate.dayOne}
          />
          <span className="text-3xl mx-1">:</span>

          <TimeDigit
            digit={hourTen}
            official={official}
            shouldAnimate={shouldAnimate.hourTen}
          />
          <TimeDigit
            digit={hourOne}
            official={official}
            shouldAnimate={shouldAnimate.hourOne}
          />
          <span className="text-3xl mx-1">:</span>
          {/* 分钟 */}
          <TimeDigit
            digit={minuteTen}
            official={official}
            shouldAnimate={shouldAnimate.minuteTen}
          />
          <TimeDigit
            digit={minuteOne}
            official={official}
            shouldAnimate={shouldAnimate.minuteOne}
          />
          <span className="text-3xl mx-1">:</span>
          {/* 秒数 */}
          <TimeDigit
            digit={secondTen}
            official={official}
            shouldAnimate={shouldAnimate.secondTen}
          />
          <TimeDigit
            digit={secondOne}
            official={official}
            shouldAnimate={shouldAnimate.secondOne}
          />
        </div>
      )}
      {!is_joiner && state === 11 && (
        <JTImage src={getImageUrl('roll/detail/notJoin.png')} alt="notJoin" className="w-[8.25rem] h-[3.625rem] pt-2.5" />
      )}
      {is_joiner && state === 11 && (
        <JTImage src={getImageUrl('roll/detail/isOpen.png')} alt="isOpen" className="w-[8.25rem] h-[3.625rem] pt-2.5" />
      )}
    </JTImage>
  );
};
export default RoleCouwn;
