"use client";
import ListBox from "./ListBox";
import JTImage from "~/src/app/components/JTImage";
import useBoxList from "../../hooks/useBoxList";
import { useState, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import getImageUrl from "~/src/utils/image";

const List = () => {
  const { boxList } = useBoxList();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  useEffect(() => {
    if (emblaApi) {
      const onSelect = () => {
        setActiveIndex(emblaApi.selectedScrollSnap());
      };
      emblaApi.on("select", onSelect);
      return () => {
        emblaApi.off("select", onSelect);
      };
    }
  }, [emblaApi]);

  useEffect(() => {
    if (emblaApi && emblaApi.selectedScrollSnap() !== activeIndex) {
      emblaApi.scrollTo(activeIndex);
    }
  }, [activeIndex, emblaApi]);

  return (
    <>
      <div className="w-full flex justify-center  relative">
        <JTImage
          src={getImageUrl('openBox/list/bg.png')}
          className="w-full h-[6.125rem]"
          alt="titleBg"
          childrenClassName="flex justify-center items-center gap-1"
        >
          {boxList.map((item, index) => {
            return (
              <JTImage
                key={index}
                src={activeIndex === index ? getImageUrl('openBox/list/titleBtn_active.png') : getImageUrl('openBox/list/titleBtn.png')}
                alt="titleBtn"
                width={1920}
                height={1080}
                className="w-[4.25rem] h-[2.3125rem] cursor-pointer"
                onClick={() => setActiveIndex(index)}
              >
                <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
                  {activeIndex === index ? (
                    <span
                      className=" text-sm text-transparent bg-clip-text
                  bg-shimmer-gradient
                  bg-200% animate-text-shimmer
                  drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]"
                    >
                      {item.name}
                    </span>
                  ) : (
                    <span className=" text-sm text-white/50">{item.name}</span>
                  )}
                </div>
              </JTImage>
            );
          })}
        </JTImage>
      </div>
      <div className="overflow-hidden relative" ref={emblaRef}>
        
        <div className="flex">
          {boxList.map((item, index) => (
            <div className="min-w-0 flex-[0_0_100%]" key={index}>
              <div className="flex flex-col items-center">
                <div className="mt-2 grid grid-cols-2 gap-5">
                  {item.case.map((caseItem) => (
                    <ListBox key={caseItem.key} data={caseItem} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default List;
