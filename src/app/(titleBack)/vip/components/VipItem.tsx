"use client";
import Bg from "@/assets/vip/bg.png";
import JTImage from "~/src/app/components/JTImage";
import Title from "@/assets/vip/title.png";
import VipBg from "@/assets/vip/vipBg.png";
import Role from "@/assets/vip/role.png";

import BaseProgress from "~/src/app/components/BaseProgress";
import getImageUrl from "~/src/utils/image";
import UserAvatar from "~/src/app/components/UserAvatar";
const VipItem = ({ data, box }: { data: any; box: any }) => {
  if (!data) return null;
  return (
    <div className=" relative">
      <JTImage
        src={Bg.src}
        alt="vip"
        className="w-[19.6875rem] h-auto aspect-[315/481] text-white"
      >
        <JTImage
          src={Title}
          alt="title"
          className="w-[7rem] h-[2.6875rem]"
          childrenClassName="flex justify-center items-center text-white text-2xl"
        >
          VIP {data.level}
        </JTImage>
        <div className="flex flex-col gap-1 w-full items-center pt-4 px-10">
          <div className="flex w-full justify-center">
            <img
              src={data.brand_border}
              alt="brand"
              className="w-[5.6875rem] h-auto"
            />
          </div>
          <div className="flex items-center  text-sm">
            <JTImage
              src={getImageUrl("profile/vipBg.png")}
              alt="vip"
              className="w-[2.9375rem] h-[1.3125rem]"
            >
              <div className="w-full flex justify-center items-center text-xs h-full">
                VIP{data.level}
              </div>
            </JTImage>
            <BaseProgress
              className="w-[8.4375rem] h-[1.3125rem]"
              progress={0}
            />
            <JTImage
              src={getImageUrl("profile/vipBg.png")}
              alt="vip"
              className="w-[2.9375rem] h-[1.3125rem]"
            >
              <div className="w-full flex justify-center items-center text-xs h-full">
                {data.level + 1 === 11
                  ? "MAX"
                  : "VIP" + (Number(data.level) + 1)}
              </div>
            </JTImage>
          </div>
          <div className="flex flex-col w-full gap-2">
            <div className="w-full justify-between flex">
              <span>专属铭牌</span>
              <img src={data.brand} alt="brand" className=" h-[1.25rem]" />
            </div>
            <div className="w-full justify-between flex">
              <span>头像框</span>
              <img
                src={data.border}
                alt="brand"
                className="w-[1.875rem] h-auto"
              />
            </div>
            <div className="w-full justify-between flex">
              <span>赠送比例</span>
              <div>{data.ratio}%</div>
            </div>
          </div>
          {data.level >= 3 && (
            <JTImage
              src={VipBg}
              alt="vip"
              className="w-[14.875rem] h-[3.875rem] "
              childrenClassName=" pt-2 px-3 flex justify-between"
            >
              <div className="flex flex-col text-xs pt-2">
                <span className="">VIP福利箱</span>
                <span className="text-[0.625rem]">
                  每24小时可开启专属福利箱
                </span>
              </div>
              {box !== "" && (
                <div className="flex justify-center items-center">
                  <img src={box} alt="box" className="w-[3.125rem] h-auto" />
                </div>
              )}
            </JTImage>
          )}

          <div className="flex flex-col w-full items-center">
            <div>晋升条件</div>
            <JTImage
              src={Role}
              alt="role"
              className="w-[14.875rem] h-[2.125rem]"
              childrenClassName="grid grid-cols-2 text-xs"
            >
              <div className="w-full h-full flex justify-center items-center">
                充值累计
              </div>
              <div className="w-full h-full flex justify-center items-center">
                {data.min_amount}
              </div>
            </JTImage>
          </div>
        </div>
      </JTImage>
    </div>
  );
};
export default VipItem;
