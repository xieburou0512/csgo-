"use client";

import { Toaster, toast as hotToast, ToastBar, Toast } from "react-hot-toast";
import Image from "next/image";
import React from "react";
import getImageUrl from "~/src/utils/image";
import JTCSImage from "../JTCSImage";

// 默认配置，可按需修改 custom 样式调整通过blank 使用toast('warning')
const toasterOptions = {
  position: "top-center" as const,
  containerStyle: {
    top: "3.875rem",
  },
  toastOptions: {
    duration: 2500,
    style: {
      padding: "0",
    },
    blank: {
      style: {
        color: "#F5A524",
        maxWidth: "21.875rem",
      },
    },
    success: {
      style: {
        color: "#17C964",
        maxWidth: "21.875rem",
      },
    },
    error: {
      style: {
        color: "#F31260",
        maxWidth: "21.875rem",
      },
    },
    loading: {
      style: {
        color: "#006FEE",
        maxWidth: "21.875rem",
      },
    },
  },
};
const backgroundStyle = {
  success: getImageUrl("toast/success.png"),
  error: getImageUrl("toast/danger.png"),
  loading: getImageUrl("toast/pending.png"),
  blank: getImageUrl("toast/warning.png"),
};

// 预加载图片的函数
const preloadImages = () => {
  Object.values(backgroundStyle).forEach((src) => {
    const img = document.createElement('img');
    img.src = src;
  });
};

// 模块加载时立即预加载所有图片
if (typeof window !== 'undefined') {
  preloadImages();
}

/**
 * 全局 Toaster 容器。建议在布局组件中只渲染一次。
 * 调用示例：
 *   import { toast } from "@/app/components/BaseToast";
 *   toast.success("操作成功");
 */
const BaseToast = () => {
  return (
    <Toaster {...(toasterOptions as any)}>
      {(t: Toast) => {
        return (
          <ToastBar
            toast={t}
            style={{
              background: "transparent",
              ...t.style,
              boxShadow: "none",
            }}
          >
            {({ icon, message }) => {
              const imgSrc =
                backgroundStyle[t.type as keyof typeof backgroundStyle];
              return (
                <div
                  key={t.id}
                  className=" relative   flex items-center justify-center  text-xl"
                >
                  {imgSrc && (
                    <JTCSImage
                      src={imgSrc}
                      className=" relative w-[21.875rem] h-auto"
                      alt="toast background"
                      width={1920}
                      height={1080}
                      sizes="100vw"
                      unoptimized={true}
                      priority={true}
                    />
                  )}
                  <span className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
                    {message}
                  </span>
                </div>
              );
            }}
          </ToastBar>
        );
      }}
    </Toaster>
  );
};

// 重新导出 toast 方法，方便统一引用
export const toast = hotToast;

export default BaseToast;
