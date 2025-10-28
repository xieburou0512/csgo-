"use client";

import { useEffect, useRef } from "react";

const DisablePullToRefresh = () => {
  /**
   * iOS ≤ 15 以及部分旧版 Android 浏览器不支持 overscroll-behavior，
   * 这里作为降级方案通过阻止系统级下拉刷新。
   * 1. 若浏览器已支持 overscroll-behavior，则无需再绑定事件。
   * 2. 若不支持，仅在页面滚动位置为 0、且手势为下拉、且事件目标不在可滚动容器内时阻止默认行为。
   */

  const supportsOverscroll =
    typeof CSS !== "undefined" && CSS.supports?.("overscroll-behavior-y", "contain");

  const startY = useRef<number>(0);
  const lastTouchEnd = useRef<number>(0);

  useEffect(() => {
    if (supportsOverscroll) return; // 现代浏览器已通过 CSS 解决

    const isInScrollableContainer = (el: HTMLElement | null): boolean => {
      while (el && el !== document.body) {
        const style = window.getComputedStyle(el);
        const overflowY = style.overflowY;
        if ((overflowY === "auto" || overflowY === "scroll") && el.scrollHeight > el.clientHeight) {
          return true;
        }
        el = el.parentElement;
      }
      return false;
    };

    const handleTouchStart = (e: TouchEvent) => {
      startY.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const currentY = e.touches[0].clientY;
      const deltaY = currentY - startY.current;

      // 仅当向下滑动且页面已在顶部，且不在可滚动容器内时阻止默认行为
      if (deltaY > 0 && window.scrollY === 0 && !isInScrollableContainer(e.target as HTMLElement)) {
        e.preventDefault();
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const now = Date.now();
      if (now - lastTouchEnd.current < 300) {
        e.preventDefault();
      }
      lastTouchEnd.current = now;
    };

    // 使用 passive: false 才能调用 preventDefault()
    document.addEventListener("touchstart", handleTouchStart, { passive: true });
    document.addEventListener("touchmove", handleTouchMove, { passive: false });
    document.addEventListener("touchend", handleTouchEnd, { passive: false });

    return () => {
      document.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleTouchEnd);
    };
  }, [supportsOverscroll]);

  return null; // 此组件不渲染任何内容
};

export default DisablePullToRefresh; 