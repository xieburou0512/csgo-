import ItemBg from "@/assets/roll/list/itemBg.png";
import ItemBg2 from "@/assets/roll/list/itemBg2.png";
import Icon1 from "@/assets/roll/list/icon1.png";
import Icon2 from "@/assets/roll/list/icon2.png";
import User from "@/assets/roll/list/user.png";
import User2 from "@/assets/roll/list/user2.png";
import End from "@/assets/roll/list/endBg.png";
import JTImage from "~/src/app/components/JTImage";
import GoldIcon from "@/assets/header/icon2.png";
import { ItemPreviewType, RollRoomItemType } from "../server/type";
import BoxItemBg from "@/assets/roll/list/boxItemBg.png";
import ItemPrice from "@/assets/roll/list/itemPrice.png";
import UserBg from "@/assets/roll/list/userBg.png";
import { formatDate, formatNumber } from "~/src/utils/format";
import Image from "next/image";
import LayeredImage from "~/src/app/components/LayeredImage";
import getImageUrl from "~/src/utils/image";
import JTCSImage from "~/src/app/components/JTCSImage";
interface RoleItemProps {
  type: number;
  data: RollRoomItemType;
}

const BoxItem = ({ data }: { data: ItemPreviewType }) => {
  return (
    <JTImage
      src={getImageUrl('roll/list/boxItemBg.png')}
      alt="boxItemBg"
      className="w-[3.9375rem] h-[4.4375rem] relative"
      childrenClassName="flex flex-col items-center justify-center"
    >
      <div className="flex-1  flex justify-center w-full items-end">
        <JTCSImage
          src={
            data.item_type === 1 && data.package
              ? data.package.item_info.icon_url
              : ItemPrice
          }
          alt="itemPrice"
          width={1920}
          height={1080}
          sizes="100vw"
          className="w-[3.125rem] h-auto "
        />
      </div>
      <span className="text-xs text-white mb-2">
        {data.item_type === 2 ? data.balance : data.price}
      </span>
    </JTImage>
  );
};

const RoleItem = ({ type, data }: RoleItemProps) => {
  const color = type === 2 ? "text-[#A4FCFF]" : "text-[#FFD9A4]";

  return (
    <JTImage
      src={type === 2 ? getImageUrl('roll/list/itemBg.png') : getImageUrl('roll/list/itemBg2.png')}
      alt="itemBg"
      className="w-full h-[10.0625rem]"
      childrenClassName="flex items-center justify-center"
    >
      {data.state === 11 && (
        <JTCSImage
          src={getImageUrl('roll/list/endBg.png')}
          alt="end"
          width={1920}
          height={1080}
          sizes="100vw"
          unoptimized={true}
          className="w-full h-[80%] absolute z-[11] "
        />
      )}
      <div className={`flex flex-col py-5 px-4 ${color}`}>
        <span className="text-center">{data.name}</span>
        <div className="flex items-center mt-1.5">
          <LayeredImage
            bg={UserBg}
            alt={"User"}
            width={"3rem"}
            avatar={data.user.profile.headicon}
          />
          <div className="flex items-center gap-1 ml-1">
            {data.items_preview.map((item) => {
              return <BoxItem key={item.id} data={item} />;
            })}
          </div>
          <div className="flex flex-col items-center text-[0.625rem] flex-1 gap-1 font-stencil">
            <span className="flex items-center gap-1">
              <JTImage
                src={type === 2 ? getImageUrl('roll/list/user2.png') : getImageUrl('roll/list/user.png')}
                alt="user"
                className="w-[1.3125rem] h-4"
              />
              {data.joiners_count}
            </span>
            <span className="text-money flex items-center gap-1">
              <JTImage
                src={getImageUrl('header/icon2.png')}
                alt="money"
                className="w-4 h-[1.125rem]"
              />
              {formatNumber(data.total_amount)}
            </span>
          </div>
        </div>
        <div className="w-full flex items-center justify-between text-xs mt-1.5 px-2">
          <span>{formatDate(data.due_ts)} 开奖</span>
          <span className="flex items-center gap-1">
            <JTImage
              src={type === 2 ? getImageUrl('roll/list/icon1.png') : getImageUrl('roll/list/icon2.png')}
              alt="icon1"
              className="w-[0.625rem] h-[0.625rem]"
            />
            充值{data.charge_limit}元可参与
          </span>
        </div>
      </div>
    </JTImage>
  );
};
export default RoleItem;
