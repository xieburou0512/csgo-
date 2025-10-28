"use client";
import {
  EmblaCarouselType,
  EmblaOptionsType,
  EmblaPluginType,
} from "embla-carousel";
import { useCallback, useEffect } from "react";

/**
 * useEmblaAutoScrollCallback:  AutoScroll 开启、关闭监听
 * useEmblaAutoplayCallback: Autoplay 开启、关闭监听
 */
export function useEmblaAutoScrollCallback({
  emblaApi,
  isShowView,
}: {
  emblaApi: EmblaCarouselType | undefined;
  isShowView: boolean;
}) {
  useEffect(() => {
    isShowView ? onEmblaPlay() : onEmblaStop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isShowView]);

  const onEmblaPlay = useCallback(() => {
    const autoScroll = emblaApi?.plugins()?.autoScroll;
    if (!autoScroll) return;
    const reset = autoScroll.play;
    // console.log('autoScroll-onEmblaPlay', autoScroll)
    reset();
  }, [emblaApi]);

  const onEmblaStop = useCallback(() => {
    const autoScroll = emblaApi?.plugins()?.autoScroll;
    if (!autoScroll) return;
    const reset = autoScroll.stop;
    // console.log('autoScroll-onEmblaStop', autoScroll)
    reset();
  }, [emblaApi]);
}

// export function useEmblaAutoplayCallback({
//   emblaApi,
//   isShowView,
// }: {
//   emblaApi: EmblaCarouselType | undefined;
//   isShowView: boolean;
// }) {
//   useEffect(() => {
//     isShowView ? onEmblaPlay() : onEmblaStop();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [isShowView]);

//   const onEmblaPlay = useCallback(() => {
//     const autoplay = emblaApi?.plugins()?.autoplay;
//     if (!autoplay) return;
//     const reset = autoplay.play;
//     // console.log('autoplay-onEmblaPlay', autoplay)
//     reset();
//   }, [emblaApi]);

//   const onEmblaStop = useCallback(() => {
//     const autoplay = emblaApi?.plugins()?.autoplay;
//     if (!autoplay) return;
//     const reset = autoplay.stop;
//     // console.log('autoScroll-onEmblaStop', autoplay)

//     reset();
//   }, [emblaApi]);
// }

