import React from "react";
import JTImage from "~/src/app/components/JTImage";
import Image from "next/image";
import Link from "next/link";
import getImageUrl from "~/src/utils/image";
import JTCSImage from "~/src/app/components/JTCSImage";

const RoomListFooter = ({
  page,
  setPage,
}: {
  page: {
    currentPage: number;
    page: number;
    pageSize: number;
  };
  setPage: React.Dispatch<
    React.SetStateAction<{
      currentPage: number;
      page: number;
      pageSize: number;
    }>
  >;
}) => {
  return (
    <div className=" fixed bottom-0 h-[4.8125rem] w-[23.4375rem] z-30">
      <div className=" w-full h-full flex items-center justify-center  relative">
        <JTCSImage
          src={getImageUrl("peakfight/room/footer.png")}
          alt="footerBg"
          className=" absolute"
          width={1920}
          height={1080}
          sizes="100vw"
          unoptimized={true}
        />
        <div className="w-full h-full flex items-center justify-end gap-2.5 px-4">
          <Link href="/peakfight/create?bet_kind=1&kind=1">
            <JTImage
              src={getImageUrl("peakfight/room/btn1.png")}
              alt="btn1"
              className="w-[6.625rem] h-[3.3125rem] cursor-pointer"
              childrenClassName="flex items-center justify-center"
            >
              创建欧皇
            </JTImage>
          </Link>
          <Link href="/peakfight/create?bet_kind=2&kind=2">
            <JTImage
              src={getImageUrl("peakfight/room/btn2.png")}
              alt="btn2"
              className="w-[6.625rem] h-[3.3125rem] cursor-pointer"
              childrenClassName="flex items-center justify-center"
            >
              创建非酋
            </JTImage>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RoomListFooter;
