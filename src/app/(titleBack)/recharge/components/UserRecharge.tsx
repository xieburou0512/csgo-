"use client";
import Bg from "@/assets/recharge/bg.png";
import BgActive from "@/assets/recharge/bgActive.png";
import BottomPng from "@/assets/recharge/bottom.png";
import Btn2 from "@/assets/peakfight/room/btn2.png";
import Image from "next/image";
import { useMemo, useState } from "react";
import useRecharge from "../hooks/useRecharge";
import JTImage from "~/src/app/components/JTImage";
import { userRecharge } from "../server/api";
import { showQrcodeModal } from "~/src/app/components/QrcodeModal";
import { toast } from "~/src/app/components/BaseToast";
import JTCSImage from "~/src/app/components/JTCSImage";
const UserRecharge = () => {
  const [activeItem, setActiveItem] = useState<number>(0);
  const { data, payList } = useRecharge();
  const price = useMemo(() => {
    console.log(payList);
    if (data) {
      return data[activeItem].amount;
    }
    return 0;
  }, [data, activeItem, payList]);

  const handleRecharge = async (way: number) => {
    try {
      const res = await userRecharge({
        amount: price,
        pay_type: way,
      });
      if (res.code === 0) {
        // window.location.href = res.body.pay_url;
        if (way === 200) {
          if (res.body.pay_url) {
            window.location.href = res.body.pay_url;
          } else {
            showQrcodeModal({
              url: res.body.qrcode,
              no: res.body.out_trade_no,
              payAmount: res.body.pay_amount,
            });
          }
        } else {
          showQrcodeModal({
            url: res.body.pay_url ? res.body.pay_url : res.body.qrcode,
            no: res.body.out_trade_no,
            payAmount: res.body.pay_amount,
          });
        }
      }
    } catch (error) {
      toast.error("支付系统出错", { id: "pay_error" });
    }
  };

  return (
    <>
      <div className="grid grid-cols-3 gap-2 h-[23.75rem] overflow-y-auto">
        {data?.map((item: any, key: number) => (
          <JTImage
            key={key}
            src={activeItem === key ? BgActive : Bg}
            alt="bg"
            className="flex w-[6.3125rem] h-[7.5rem] cursor-pointer"
            childrenClassName="flex flex-col items-center justify-center"
            onClick={() => setActiveItem(key)}
          >
            {item.image && (
              <JTCSImage
                src={process.env.NEXT_PUBLIC_ADMIN_URL + item.image}
                width={1920}
                height={1080}
                alt="item"
                className="w-[3.125rem] h-auto"
              />
            )}

            <span>{item.coins}</span>
          </JTImage>
        ))}
      </div>
      <div className="flex w-full pt-5 mt-auto">
        <JTImage
          src={BottomPng}
          alt="bottom"
          className="flex w-full h-[7.25rem]"
          childrenClassName="flex items-center justify-between px-10"
        >
          <span>
            支付金额：
            <span className="text-money">{price}</span>元
          </span>
          {payList && (
            <div className=" grid grid-cols-2 items-center gap-2">
              {payList?.map((item: number, index: number) => (
                <JTImage
                  src={Btn2}
                  alt="btn"
                  key={index}
                  className="w-[4.375rem] aspect-[106/53] cursor-pointer text-xs"
                  childrenClassName="flex items-center justify-center text-sm"
                  onClick={() => {
                    handleRecharge(item);
                  }}
                >
                  {item === 20 ? "微信" : "支付宝" + index}
                </JTImage>
              ))}
            </div>
          )}
        </JTImage>
      </div>
    </>
  );
};
export default UserRecharge;
