"use client";

import { useCallback, useEffect, useState } from "react";
import { EmblaOptionsType } from "embla-carousel";
import useEmblaCarousel from "embla-carousel-react";
import VipItem from "./components/VipItem";
import useVipList from "./hooks/useVipList";
import useVipBox from "./hooks/useVipBox";

const VipPage = () => {
  const { data } = useVipList();
  const { data: box } = useVipBox();
  const options: EmblaOptionsType = {
    align: "center",
    loop: true,
    dragFree: false,
    containScroll: "trimSnaps",
    slidesToScroll: 1,
  };

  const [emblaRef, emblaApi] = useEmblaCarousel(options);
  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true);
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setPrevBtnDisabled(!emblaApi.canScrollPrev());
    setNextBtnDisabled(!emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);
  if (data)
    return (
      <div className="w-full h-full relative pt-5">
        <div className="embla overflow-hidden" ref={emblaRef}>
          <div className="embla__container flex">
            {data ? [...data].reverse().map((item, key) => {
              if (key === 10) return null;
              return (
                <div
                  key={key}
                  className="embla__slide flex-shrink-0 w-full flex justify-center"
                >
                  <VipItem
                    data={item}
                    box={
                      box?.find((items) => items.vip_level === item.level)
                        ?.cover || ""
                    }
                  />
                </div>
              );
            }) : null}
          </div>
        </div>

        {/* 轮播控制按钮 */}
        <div className="absolute top-1/2 left-4 transform -translate-y-1/2 z-10">
          <button
            className={`w-10 h-10 rounded-full bg-black/30 text-white flex items-center justify-center transition-opacity ${
              prevBtnDisabled ? "opacity-30" : "opacity-70 hover:opacity-100"
            }`}
            onClick={scrollPrev}
            disabled={prevBtnDisabled}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M10 12L6 8L10 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <div className="absolute top-1/2 right-4 transform -translate-y-1/2 z-10">
          <button
            className={`w-10 h-10 rounded-full bg-black/30 text-white flex items-center justify-center transition-opacity ${
              nextBtnDisabled ? "opacity-30" : "opacity-70 hover:opacity-100"
            }`}
            onClick={scrollNext}
            disabled={nextBtnDisabled}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M6 4L10 8L6 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    );
};

export default VipPage;
