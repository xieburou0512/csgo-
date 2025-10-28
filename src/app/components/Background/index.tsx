"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";

// Import background images
import getImageUrl from "~/src/utils/image";
import JTCSImage from "../JTCSImage";


// Define a mapping from pathnames to background images
const backgroundMap: Record<string, any> = {
  "/profile": getImageUrl("background/profile.png"),
  "/openBox": getImageUrl("background/openBox.png"),
  "/balanceRecord": getImageUrl("background/recordBg.png"),
  "/rechargeRecord": getImageUrl("background/recordBg.png"),
  "/withdrawRecord": getImageUrl("background/recordBg.png"),
  '/recharge':getImageUrl("background/rechargeBg.png"),
  '/bag':getImageUrl("background/bagBg.png"),
  '/shop':getImageUrl("background/shopBg.png"),
  '/vip':getImageUrl("background/bagBg.png")
  // You can add more path-to-image mappings here
  // e.g., "/settings": SettingsBg,
};

const Background = () => {
  const pathname = usePathname();

  const getBackgroundImage = () => {
    const matchedPath = Object.keys(backgroundMap).find(path => pathname.startsWith(path));
    return matchedPath ? backgroundMap[matchedPath] : getImageUrl("background/h5Bg.png");
  };

  const backgroundImage = getBackgroundImage();

  return (
    <JTCSImage
      src={backgroundImage}
      alt="background"
      className="absolute inset-0 "
      sizes="100vw"
      priority
      fill
      unoptimized={true}
    />
  );
};

export default Background;
