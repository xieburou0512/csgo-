import CountDownBg from "@/assets/peakfight/open/countBg.png";
import CountDownItem from "@/assets/peakfight/open/countItem.png";
import CountMain from "@/assets/peakfight/open/countMain.png";
import Image from "next/image";
import JTCSImage from "~/src/app/components/JTCSImage";
import getImageUrl from "~/src/utils/image";
const RoomCountDown = ({ count }: { count: number }) => {
  return (
    <div className="relative w-full h-[9.25rem] flex items-center justify-center">
      <JTCSImage
        src={getImageUrl("peakfight/open/countBg.png")}
        alt="CountDownBg"
        className="w-full h-full absolute"
        sizes="100vw"
        width={1920}
        height={1080}
        unoptimized={true}
      />
      <div className="w-full h-full flex items-center justify-center relative gap-2">
        <div className="flex items-center justify-center gap-1">
          <JTCSImage
            src={getImageUrl("peakfight/open/countItem.png")}
            alt="CountDownItem"
            className="w-[1.6875rem] h-[2.75rem] "
            sizes="100vw"
            width={1920}
            height={1080}
            unoptimized={true}
          />
          <JTCSImage
            src={getImageUrl("peakfight/open/countItem.png")}
            alt="CountDownItem"
            className="w-[1.6875rem] h-[2.75rem] "
            sizes="100vw"
            width={1920}
            height={1080}
            unoptimized={true}
          />
          <JTCSImage
            src={getImageUrl("peakfight/open/countItem.png")}
            alt="CountDownItem"
            className="w-[1.6875rem] h-[2.75rem] "
            sizes="100vw"
            width={1920}
            height={1080}
            unoptimized={true}
          />
        </div>
        <div className="w-[5.5625rem] h-[5.75rem] relative flex items-center justify-center">
          <JTCSImage src={getImageUrl("peakfight/open/countMain.png")} alt="CountMain" className="absolute" sizes="100vw"
            width={1920}
            height={1080}
            unoptimized={true}
          />
          <span className=" flex text-[#FFCA86] relative text-4xl font-stencil">
            {count}
          </span>
        </div>
        <div className="flex items-center justify-center gap-1 rotate-180">
          <JTCSImage
            src={getImageUrl("peakfight/open/countItem.png")}
            alt="CountDownItem"
            className="w-[1.6875rem] h-[2.75rem] "
            sizes="100vw"
            width={1920}
            height={1080}
            unoptimized={true}
          />
          <JTCSImage
            src={getImageUrl("peakfight/open/countItem.png")}
            alt="CountDownItem"
            className="w-[1.6875rem] h-[2.75rem] "
            sizes="100vw"
            width={1920}
            height={1080}
            unoptimized={true}
          />
          <JTCSImage
            src={getImageUrl("peakfight/open/countItem.png")}
            alt="CountDownItem"
            className="w-[1.6875rem] h-[2.75rem] "
            sizes="100vw"
            width={1920}
            height={1080}
            unoptimized={true}
          />
        </div>
      </div>
    </div>
  );
};
export default RoomCountDown;
