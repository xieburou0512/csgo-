"use client";
import { useRouter } from "next/navigation";
import { MenuTabConfig } from "../config";
import JTCSImage from "../../components/JTCSImage";
import { toast } from "../../components/BaseToast";
import { useEffect, useRef, useState } from "react";
import useUserInfo from "../../hooks/user/useUserInfo";
import { useUserLogin } from "../../hooks/user/useUserLogin";
import { showCDKModal } from "../../components/CDKModal";

const MenuTab = () => {
  const router = useRouter();
  const customerServerRef = useRef<any>(null);
  const { userInfo } = useUserInfo();
  const { requireLogin } = useUserLogin();

  // 动态加载客服脚本（每次都重新加载）
  const loadCustomerScript = () => {
    return new Promise<void>((resolve, reject) => {
      // 每次都移除之前的脚本
      const existingScript = document.querySelector(
        'script[src="https://kf.eskins.xn--fiqs8s/customerServer.js"'
      );
      if (existingScript) {
        existingScript.remove();
      }

      // 动态创建并加载脚本
      const script = document.createElement("script");
      script.src = "https://kf.eskins.xn--fiqs8s/customerServer.js";
      script.async = true;

      script.onload = () => {
        console.log("客服脚本加载成功");
        resolve();
      };

      script.onerror = () => {
        console.error("客服脚本加载失败");
        reject(new Error("客服脚本加载失败"));
      };

      const firstScript = document.getElementsByTagName("script")[0];
      if (firstScript && firstScript.parentNode) {
        firstScript.parentNode.insertBefore(script, firstScript);
      } else {
        document.head.appendChild(script);
      }
    });
  };

  // 初始化客服系统
  const initCustomerServer = () => {
    // 每次初始化前先清理之前的DOM元素
    document.getElementById("iframe_content")?.remove();
    document.getElementById("chat-app")?.remove();
    customerServerRef.current = null;

    if (userInfo) {
      try {
        if (
          typeof window !== "undefined" &&
          (window as any).initCustomerServer &&
          typeof (window as any).initCustomerServer === "function"
        ) {
          const option = {
            openUrl: "https://kf.eskins.xn--fiqs8s", // 打开客服聊天框的地址
            token: "0faf9786fa6240cf9a5fceb0b46e0382", // token
            kefuid: "", // 默认为空自动对接客服
            isShowTip: false, // 不显示默认的联系客服按钮
            windowStyle: "center", // 普通中间弹窗样式
            domId: "customerServerTip",
            insertDomNode: "body", // 插入到 body
            // 设置客户信息
            sendUserData: {
              uid: userInfo?.profile.id, // 用户id
              nickName: userInfo?.nick_name, // 用户昵称
              phone: userInfo?.phone, // 用户联系方式
              sex: "1", // 用户性别
              avatar: userInfo?.profile.headicon, // 用户头像 URL地址
              openid: "", // 微信openid
            },
          };

          customerServerRef.current = new (window as any).initCustomerServer(
            option
          );
          customerServerRef.current.init();
          console.log("客服系统已初始化");
          return true;
        }
      } catch (error) {
        console.error("初始化客服系统时发生错误:", error);
        return false;
      }
    }
    return false;
  };

  // 打开客服窗口
  const openCustomerService = async () => {
    if (!userInfo) {
      toast.error("请先登录");
      return;
    }

    try {
      // 重新加载脚本
      await loadCustomerScript();
      
      // 重新初始化客服系统
      const initSuccess = initCustomerServer();
      if (!initSuccess) {
        toast.error("客服系统初始化失败");
        return;
      }

      // 确保客服系统已准备就绪后打开窗口
      if (customerServerRef.current) {
        customerServerRef.current.getCustomeServer();
      } else {
        toast.error("客服系统未就绪");
      }
    } catch (error) {
      console.error("打开客服窗口时发生错误:", error);
      toast.error("客服系统开启失败");
    }
  };

  const openModal = (value: string) => {
    if (value === "customer") {
      openCustomerService();
    }
  };

  return (
    <div className=" w-full flex justify-between px-4 mt-10">
      {MenuTabConfig.map((item: any) => (
        <div
          key={item.name}
          className="w-[2.875rem] h-[2.375rem] relative flex justify-center items-center cursor-pointer"
          onClick={() => {
            if (item.login && !requireLogin()) {
              return;
            }

            if (process.env.NEXT_PUBLIC_ENV === "production" && !item.main) {
              return toast.error("功能暂未开放，敬请期待", {
                id: "create_room",
              });
            }
            if (item.type === "url") {
              router.push(item.path);
            }

            if (item.value === "customer") {
              openModal(item.value);
            }
            if (item.value === "cdk") {
              showCDKModal();
            }
          }}
        >
          <JTCSImage
            src={item.bg}
            alt={item.name}
            className=" absolute inset-0"
            width={1920}
            height={1080}
            sizes="100vw"
            unoptimized={true}
          />
          <JTCSImage
            src={item.font}
            alt={item.name}
            width={48}
            height={64}
            className="w-[1.5rem] h-[2rem] relative"
            sizes="100vw"
            unoptimized={true}
          />
        </div>
      ))}
    </div>
  );
};

export default MenuTab;

