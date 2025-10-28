"use client";
import { useRef, useEffect } from "react";
import CountUp from "react-countup";

const BaseNumber = ({
  value,
  className,
}: {
  value: number;
  className?: string;
}) => {
  const prevValueRef = useRef(value);

  // 记录上一次的 value
  useEffect(() => {
    prevValueRef.current = value;
  }, [value]);

  return (
    <CountUp start={prevValueRef.current} end={value} duration={1} decimals={2}>
      {({ countUpRef }) => <span ref={countUpRef} className={className} />}
    </CountUp>
  );
};

export default BaseNumber;
