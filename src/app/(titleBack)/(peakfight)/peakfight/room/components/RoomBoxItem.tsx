import JTImage from "~/src/app/components/JTImage";
import Image from "next/image";
import { rank } from "~/src/config/rank";
import getImageUrl from "~/src/utils/image";
import JTCSImage from "~/src/app/components/JTCSImage";

export const RoomBoxItem = ({ data }: { data: any }) => {
  if (data?.item_info?.icon_url)
    return (
      <JTImage
        src={getImageUrl("peakfight/open/box.png")}
        alt="boxBg"
        className="w-[4.75rem] h-[2.8125rem] flex-shrink-0 duration-300 transition-all"
        childrenClassName="flex items-center justify-center "
      >
        <img
          src={data.item_info.icon_url}
          alt="icon_url2"
          className="w-[2.8125rem] h-auto "
        />
        <img
          src={
            rank[data?.item_info?.custom_rarity as keyof typeof rank]?.bg.src
          }
          alt="rank"
          className="w-full h-full absolute left-0"
        />
      </JTImage>
    );
};
