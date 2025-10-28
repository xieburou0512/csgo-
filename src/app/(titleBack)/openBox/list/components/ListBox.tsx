import ListBg from "@/assets/openBox/listBg.png";
import Image from "next/image";
import MockBox from "@/assets/openBox/mockBox.png";
import BtnLeft from "@/assets/openBox/btnLeft.png";
import BtnRight from "@/assets/openBox/btnRight.png";
import Icon2 from "@/assets/header/icon2.png";
import Link from "next/link";
import { OpenBoxListCase } from "../../server/type";
import getImageUrl from "~/src/utils/image";
import JTCSImage from "~/src/app/components/JTCSImage";

const ListBox = ({ data }: { data: OpenBoxListCase }) => {
  return (
    <Link
      href={`/openBox/${data.key}`}
      className=" relative flex flex-col items-center justify-center cursor-pointer group"
    >
      <div className="relative flex items-center justify-center  ">
        <JTCSImage
          src={getImageUrl("openBox/listBg.png")}
          alt="listBg"
          width={1920}
          height={1080}
          unoptimized={true}
          className="w-[9.8125rem] h-auto"
          sizes="100vw"
        />
        {data.cover && (
          <img
            src={process.env.NEXT_PUBLIC_ADMIN_URL + data.cover}
            alt="mockBox"
            className="w-[6.25rem] h-auto absolute group-hover:scale-105 transition-all duration-300 "
            sizes="100vw"
          />
        )}
      </div>
      <div className="w-full flex justify-between">
        <div className=" relative flex justify-center items-center">
          <JTCSImage
            src={getImageUrl("openBox/btnLeft.png")}
            alt="btnLeft"
            width={1920}
            height={1080}
            unoptimized={true}
            className="w-auto h-[2.3125rem]"
            sizes="100vw"
          />
          <div className=" absolute text-xs  text-white">{data.name}</div>
        </div>
        <div className=" relative flex justify-center items-center">
          <JTCSImage
            src={getImageUrl("openBox/btnRight.png")}
            alt="btnRight"
            width={1920}
            height={1080}
            unoptimized={true}
            className="w-auto h-[2.3125rem]"
            sizes="100vw"
          />
          <div className=" absolute text-xs font-stencil font-bold text-[#EFE24D] flex items-center gap-1 leading-normal">
            <JTCSImage
              src={getImageUrl("header/icon2.png")}
              alt="icon2"
              width={1920}
              height={1080}
              unoptimized={true}
              className="w-[0.8125rem] h-auto mb-px"
              sizes="100vw"
            />
            {data.price}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ListBox;
