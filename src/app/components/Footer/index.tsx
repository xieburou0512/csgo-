"use client";
import Link from "next/link";
import { FooterConfig } from "./config";
import Image from "next/image";
import Bg1 from "@/assets/footer/bg1.png";
import Bg2 from "@/assets/footer/bg2.png";
import Bg3 from "@/assets/footer/bg3.png";
import Font5 from "@/assets/footer/font5.png";
import { usePathname } from "next/navigation";
import { useUserLogin } from "../../hooks/user/useUserLogin";
import { hiddenFooterPaths } from "~/src/config";
import { useRouter } from "next/navigation";
import { showShareCodeModal } from "../ShareCodeModal.ts";
import JTCSImage from "../JTCSImage";
const Footer = () => {
  const pathname = usePathname();
  const router = useRouter();
  if (hiddenFooterPaths.some((path) => pathname.startsWith(path))) {
    return null;
  }
  const { requireLogin } = useUserLogin();
  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 z-50 flex w-[23.4375rem] ">
      {FooterConfig.map((item) => {
        const isActive = pathname === item.path;
        return (
          <div
            key={item.font.src}
            onClick={(e) => {
              if (item.isLogin) {
                if (!requireLogin()) {
                  e.preventDefault();
                  return;
                }
              }
              if (item.path == "/share") {
                showShareCodeModal();
              } else {
                router.push(item.path);
              }
            }}
            className="relative flex h-full w-1/5 group aspect-[74/55] items-center justify-center cursor-pointer"
          >
            <JTCSImage
              src={Bg1}
              alt="bg"
              className={`absolute inset-0 group-hover:opacity-0 ${
                isActive ? "opacity-0" : ""
              }`}
              width={1920}
              height={1080}
              sizes="100vw"
            />
            <JTCSImage
              src={Bg2}
              alt="bg"
              className={`absolute inset-0 opacity-0 group-hover:opacity-100 ${
                isActive ? "opacity-100" : ""
              }`}
              width={1920}
              height={1080}
              sizes="100vw"
            />
            <JTCSImage
              src={item.font}
              alt="font"
              className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[1.25rem] w-auto group-hover:opacity-0 ${
                isActive ? "opacity-0" : ""
              }`}
              width={1920}
              height={1080}
              sizes="100vw"
            />
            <JTCSImage
              src={item.font_1}
              alt="font"
              className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[1.25rem] w-auto opacity-0 group-hover:opacity-100 ${
                isActive ? "opacity-100" : ""
              }`}
              width={1920}
              height={1080}
              sizes="100vw"
            />
          </div>
        );
      })}
      <div
        onClick={(e) => {
          if (!requireLogin()) {
            e.preventDefault();
            return;
          }
          router.push("/recharge");
        }}
        className="relative flex h-full w-1/5 aspect-[75/58] items-center justify-center group cursor-pointer"
      >
        <JTCSImage
          src={Bg3}
          alt="bg"
          className={`absolute inset-0 `}
          width={1920}
          height={1080}
          sizes="100vw"
        />
        <JTCSImage
          src={Font5}
          alt="font"
          className="relative h-[1.25rem] w-auto"
          width={1920}
          height={1080}
          sizes="100vw"
        />
      </div>
    </div>
  );
};

export default Footer;
