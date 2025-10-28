"use client";

import { useEffect, useRef } from "react";

/**
 * 禁用部分移动浏览器（如 iOS Safari、Android Chrome）的左右边缘滑动返回 / 前进手势。
 * 
 * 默认规则：
 * 1. 仅拦截从屏幕左右边缘 (edgeThreshold) 开始的水平滑动；
 * 2. 若事件目标或其祖先包含 `data-allow-edge-swipe="true"` 属性或 `allow-edge-swipe` class，则放行；
 * 3. 不影响页面内部其他水平滑动手势（轮播、拖动等）。
 */
const DisableEdgeSwipeNavigation = () => {
  const startX = useRef<number>(0);
  const startY = useRef<number>(0);

  useEffect(() => {
    const edgeThreshold = 30; // px，越小越不易误伤自定义滑动手势

    const isAllowedElement = (el: HTMLElement | null): boolean => {
      while (el && el !== document.body) {
        if (
          el.dataset.allowEdgeSwipe === "true" ||
          el.classList.contains("allow-edge-swipe")
        ) {
          return true;
        }
        el = el.parentElement;
      }
      return false;
    };

    const handleTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      startX.current = touch.clientX;
      startY.current = touch.clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 1) return; // 多指手势不拦截

      const touch = e.touches[0];
      const dx = touch.clientX - startX.current;
      const dy = touch.clientY - startY.current;

      // 水平滑动且起点在左右边缘
      const isHorizontal = Math.abs(dx) > Math.abs(dy);
      const startedFromLeftEdge = startX.current < edgeThreshold && dx > 0; // 向右滑
      const startedFromRightEdge =
        startX.current > window.innerWidth - edgeThreshold && dx < 0; // 向左滑

      if (
        isHorizontal &&
        (startedFromLeftEdge || startedFromRightEdge) &&
        !isAllowedElement(e.target as HTMLElement)
      ) {
        e.preventDefault();
      }
    };

    document.addEventListener("touchstart", handleTouchStart, { passive: true });
    document.addEventListener("touchmove", handleTouchMove, { passive: false });

    return () => {
      document.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);

  return null;
};

export default DisableEdgeSwipeNavigation; 