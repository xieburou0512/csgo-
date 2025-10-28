"use client";
import Image from "next/image";
import JTImage from "~/src/app/components/JTImage";
import { rank } from "@/config/rank";
import { useMemo } from "react";
import { formatName } from "~/src/utils/format";
import getImageUrl from "~/src/utils/image";
import JTCSImage from "~/src/app/components/JTCSImage";
interface BoxProps {
  width?: string;
  weapon: string;
  id?: number;
  level: string;
  type: 1 | 2;
  active?: boolean;
  onChange?: () => void;
  className?: string;
  headerClassName?: string;
  bottomClassName?: string;
  shadow?: string;
  price?: number;
  name?: string;
  victory?: string;
}

const Box = ({
  width,
  weapon,
  id,
  level = "e4ae39",
  type,
  active,
  onChange,
  className,
  headerClassName,
  bottomClassName,
  shadow,
  price,
  name,
  victory,
}: BoxProps) => {
  const rankBg = useMemo(() => {
    if (level) {
      return rank[level as keyof typeof rank].bg.src;
    }
  }, [level]);
  if (type === 1)
    return (
      <div className="relative flex items-center justify-center flex-shrink-0">
        <JTCSImage
          src={getImageUrl("box/boxBg1.png")}
          alt="box"
          width={1920}
          height={1080}
          className="w-full h-auto "
          style={{ width: width }}
          sizes="100vw"
        />

        <img
          src={weapon}
          alt="weapon"
          className="w-[90%] h-auto  absolute"
        />
        {rankBg ? (
          <JTCSImage
            src={rankBg}
            alt="level"
            width={1920}
            height={1080}
            className="w-[90%] h-auto absolute bottom-0.5"
            sizes="100vw"
          />
        ) : null}
        {/* <span className="text-white text-2xl absolute w-10 h-6  z-10">
        {id}
      </span> */}
      </div>
    );
  if (type === 2)
    return (
      <div
        className={` relative flex items-center  justify-center flex-shrink-0 cursor-pointer ${className}`}
        onClick={() => {
          onChange?.();
        }}
      >
        {active && (
          <>
            <div
              className={`w-[90%] h-[90%] absolute `}
              style={{
                boxShadow: shadow,
              }}
            ></div>
            <JTCSImage
              src={getImageUrl("box/boxBg2.png")}
              alt="box"
              className="absolute inset-0"
              width={1920}
              height={1080}
              sizes="100vw"
              unoptimized={true}
            />
          </>
        )}

        <div className="absolute top-0 z-10 left-0 w-full h-full flex flex-col items-center justify-center">
          {victory && (
            <div className=" absolute z-10 text-white w-full text-center bg-yellow-500/50 flex justify-center text-[0.625rem] line-clamp-1">
              {victory}
            </div>
          )}

          <div
            className={`${headerClassName} relative w-[5.8125rem] h-[4.8125rem] `}
          >
            <JTCSImage
              src={getImageUrl("box/boxHeader.png")}
              alt="weapon"
              className=" absolute"
              width={1920}
              height={1080}
              sizes="100vw"
              unoptimized={true}
            />
            <div className=" relative w-full h-full flex items-center justify-center text-white">
              <img
                src={weapon}
                alt="weapon"
                className=" w-[90%] h-auto"
              />
              {rankBg ? (
                <img
                  src={rankBg}
                  alt="level"
                  className=" w-[90%] h-auto absolute bottom-px "
                  sizes="100vw"
                />
              ) : null}
              <div className="absolute w-[5rem] h-[1rem] top-0">
                {formatName(name).abradability && (
                  <JTImage
                    src={getImageUrl("box/moSun.png")}
                    alt="moSun"
                    className="w-full h-full "
                    fill
                    sizes="(max-width: 768px) 100vw, 9.5rem"
                    childrenClassName="flex items-center justify-center text-[0.625rem] leading-none "
                  >
                    <span>{formatName(name).abradability}</span>
                  </JTImage>
                )}
              </div>
            </div>
          </div>
          <JTImage
            src={getImageUrl("box/boxBottom.png")}
            alt="boxBottom"
            className={`${bottomClassName} w-[5.375rem] h-[1.9375rem] text-white `}
          >
            <div className="relative w-full h-full flex items-center justify-center flex-col text-[0.625rem] leading-3">
              <span className="line-clamp-1">{formatName(name).name}</span>
              <span className="text-[0.625rem] text-money flex items-center gap-0.5">
                <JTImage
                  src={getImageUrl("header/icon2.png")}
                  alt="goldIcon"
                  className="w-[0.75rem] h-[0.8125rem]"
                />
                {price}
              </span>
            </div>
          </JTImage>
        </div>
      </div>
    );
};
export default Box;
