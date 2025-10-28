import JTImage from "~/src/app/components/JTImage";
import { BoxItemType } from "../../../server/type";
import Image from "next/image";
import getImageUrl from "~/src/utils/image";
import JTCSImage from "~/src/app/components/JTCSImage";
import { showMoreBoxModal } from "~/src/app/components/MoreBoxModal";
export const BoxItem = ({
  item,
  type = "1",
  onClick,
  del,
  count,
  kind,
  typeName,
}: {
  item: BoxItemType;
  type: string | null;
  onClick: () => void;
  del: () => void;
  count: number;
  kind: string;
  typeName: string;
}) => {
  return (
    <div className="relative cursor-pointer" onClick={onClick}>
      <JTImage
        src={
          type === "1"
            ? getImageUrl("peakfight/create/boxBg.png")
            : getImageUrl("peakfight/create/boxBg2.png")
        }
        alt="boxBg"
        className="w-[7rem] h-[8.375rem] "
        childrenClassName="flex items-center justify-center"
      >
        <div
          className={`w-[5.0625rem] h-[6.875rem] flex flex-col items-center justify-center  duration-300 rounded-lg overflow-hidden`}
          style={{
            boxShadow: `${
              count > 0
                ? `0 0 25px 5px ${
                    type === "1" ? "rgba(255,129,50,1)" : "rgba(174,255,255,1)"
                  }`
                : ""
            } `,
          }}
        >
          <img
            src={
              type === "1"
                ? getImageUrl("peakfight/create/moreBtn.png")
                : getImageUrl("peakfight/create/moreBtn2.png")
            }
            alt="moreBtn"
            className="w-[1.125rem] h-[1.125rem] left-0 top-5 z-10 absolute"
            onClick={(e: any) => {
              e.stopPropagation();
              console.log(item.key,kind);
              showMoreBoxModal(item.key,kind);
            }}
          />
          <div className="w-[4.25rem] h-[1.375rem] flex items-center justify-center absolute top-0 z-10">
            <JTCSImage
              src={
                type === "1"
                  ? getImageUrl("peakfight/create/titleBg.png")
                  : getImageUrl("peakfight/create/titleBg2.png")
              }
              alt="TitleBg"
              className="w-full h-full absolute"
              width={1920}
              height={1080}
              sizes="100vw"
              unoptimized={true}
            />
            <span
              className=" relative text-xs"
              style={{ color: type === "1" ? "#FFD95B" : "#AEFFFF" }}
            >
              {item.name}
            </span>
          </div>
          <JTImage
            src={getImageUrl("peakfight/create/bg.png")}
            alt="Bg"
            className="w-full h-[5.0625rem]"
            childrenClassName="flex items-center justify-center"
          >
            <img
              src={process.env.NEXT_PUBLIC_ADMIN_URL + item.cover}
              className="w-[80%] h-auto"
            />
          </JTImage>
          {count > 0 && (
            <div className=" absolute  w-full flex items-center justify-center">
              <JTImage
                src={getImageUrl("peakfight/create/cut.png")}
                className="w-5 h-5 cursor-pointer"
                alt="cut"
                onClick={(e: any) => {
                  e.stopPropagation();
                  del();
                }}
              />
              <JTImage
                src={
                  type === "1"
                    ? getImageUrl("peakfight/create/numBg.png")
                    : getImageUrl("peakfight/create/numBg2.png")
                }
                className="w-[2.375rem] h-[1.125rem]"
                alt="numbg"
                childrenClassName="flex items-center justify-center text-xs text-white"
              >
                {count}
              </JTImage>
              <JTImage
                src={getImageUrl("peakfight/create/add.png")}
                className="w-5 h-5"
                alt="add"
                onClick={onClick}
              />
            </div>
          )}
          <JTImage
            src={
              type === "1"
                ? getImageUrl("peakfight/create/titleBg.png")
                : getImageUrl("peakfight/create/titleBg2.png")
            }
            alt="boxBg"
            className="w-full h-[1.8125rem]"
            childrenClassName="flex items-center justify-center text-xs text-money gap-0.5"
          >
            <JTImage
              src={getImageUrl("header/icon2.png")}
              alt="money"
              className="w-[0.75rem] h-[0.8125rem]"
            />
            {kind === "1" && item.price}
            {kind === "2" && item.turbo_price}
            {kind === "3" && item.fly_price}
          </JTImage>
        </div>
      </JTImage>
    </div>
  );
};
