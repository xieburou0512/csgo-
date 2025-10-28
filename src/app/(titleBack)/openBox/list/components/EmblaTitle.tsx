"use client";
import Image from "next/image";

import useEmblaCarousel from "embla-carousel-react";

import { useEmblaAutoScrollCallback } from "~/src/app/hooks/useEmblaShow";
import useShowPlugins from "~/src/app/hooks/useShowPlugins";
import AutoScroll from "embla-carousel-auto-scroll";
import { OpenBoxMonitor } from "../../server/type";
import Box from "../../components/Box";
import getImageUrl from "~/src/utils/image";
import JTCSImage from "~/src/app/components/JTCSImage";

const EmblaTitle = ({ data }: { data: OpenBoxMonitor }) => {
  const { ref, isShowView } = useShowPlugins();
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
    },
    [
      AutoScroll({
        playOnInit: true,
        stopOnMouseEnter: false,
        speed: 1,
        startDelay: 200,
        stopOnInteraction: false,
      }),
    ]
  );

  useEmblaAutoScrollCallback({ emblaApi, isShowView });
    return (
      <div ref={ref}>
        <JTCSImage
          src={getImageUrl('openBox/top.png')}
          alt="top"
          width={1920}
          height={1080}
          unoptimized={true}
          className="w-full h-auto"
          sizes="100vw"
        />
        <div className="flex overflow-hidden w-full" ref={emblaRef}>
          <div className="flex">
            {data.case_records.map((item) => (
              <Box
                key={item.id}
                width="3.4375rem"
                weapon={item.item_info.icon_url}
                level={item.item_info.custom_rarity}
                type={1}
              />
            ))}
          </div>
        </div>
      </div>
    );
};
export default EmblaTitle;
