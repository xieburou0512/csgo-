import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Provider from "./provider";
import ResponsiveScript from "./components/ResponsiveScript";
import DisablePullToRefresh from "./components/DisablePullToRefresh";
import DisableEdgeSwipeNavigation from "./components/DisableEdgeSwipeNavigation";
import BaseToast from "./components/BaseToast";
import Image from "next/image";
import Background from "./components/Background";
import PageLoading from "./components/PageLoading";
import getImageUrl from "~/src/utils/image";
import JTCSImage from "./components/JTCSImage";

export const metadata: Metadata = {
  title: "JT2CS2",
  description: "csgo",
  icons: {
    icon: "https://jtcsgo.oss-cn-beijing.aliyuncs.com/web/assets/logo.png",
  },
};

// 按照 Next.js 规范，viewport 需单独导出
export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh" suppressHydrationWarning>
      <body className={`bg-black font-hero-text`}>
        <ResponsiveScript />
        <DisablePullToRefresh />
        <DisableEdgeSwipeNavigation />
        <BaseToast />
        <div className="h-[calc(var(--vh,1vh)*100)] w-screen overflow-hidden relative">
          <JTCSImage src={getImageUrl('bg.jpg')} alt="bg" fill className=" absolute inset-0 md:block hidden"  unoptimized={true} sizes="100vw"/>
          <div className="relative mx-auto h-full w-[23.4375rem] bg-black">
            <PageLoading />
            <Background />
            <Provider>{children}</Provider>
          </div>
        </div>
      </body>
    </html>
  );
}
