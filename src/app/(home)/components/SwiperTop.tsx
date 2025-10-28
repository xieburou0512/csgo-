"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { BannerData } from "../profile/server/type";
import { getImageUrl } from "@/utils/image";
import JTCSImage from "../../components/JTCSImage";

const SwiperTop = ({ bannerList }: { bannerList: BannerData[] }) => {
  // 过滤掉没有banner_image的数据
  const validBannerList = bannerList.filter(item => item.banner_image);
  
  // 如果没有有效的banner数据，显示默认内容
  if (validBannerList.length === 0) {
    return (
      <div className="relative mt-6 flex justify-center items-center">
        <JTCSImage
          src={getImageUrl("home/swiper.png")}
          alt="swiperTopBg"
          width={750}
          height={278}
          unoptimized={true}
          className="w-full h-[8.6875rem] absolute z-10 pointer-events-none"
        />
        <div className="w-[80%] h-[6.25rem] flex items-center justify-center">
          <p className="text-gray-500">暂无轮播图</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative mt-6 flex justify-center items-center">
      <JTCSImage
        src={getImageUrl("home/swiper.png")}
        alt="swiperTopBg"
        width={750}
        height={278}
        unoptimized={true}
        className="w-full h-[8.6875rem] absolute z-10 pointer-events-none"
      />
      <Swiper
        className="w-[80%] h-[6.25rem]"
        modules={[Autoplay]}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
      >
        {validBannerList.map((item) => (
          <SwiperSlide key={item.id} className=" flex justify-center items-center">
            <JTCSImage 
              src={item.banner_image} 
              alt={`banner-${item.id}`} 
              className="w-full h-full" 
              width={1920} 
              height={1080} 
              sizes="100vw"
              onError={(e) => {
                // 可以设置默认图片
                e.currentTarget.style.display = 'none';
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default SwiperTop;
