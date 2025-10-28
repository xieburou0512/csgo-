"use client";
import React, { useMemo, useState, useEffect, useRef } from "react";
import NiceModal, { useModal } from "@ebay/nice-modal-react";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

const modalVariants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
    transition: {
      duration: 0.2,
      ease: "easeIn",
    },
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};

const CustomerModal = NiceModal.create(() => {
  const router = useRouter();
  const modal = useModal();
  const [isScriptLoaded, setIsScriptLoaded] = useState(false);
  const customerServerRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleCancel = () => {
    // 移除客服系统事件监听
    if (typeof window !== 'undefined' && (window as any).$chat && typeof (window as any).$chat.off === 'function') {
      try {
        (window as any).$chat.off("chatAuthAfter");
        (window as any).$chat.off("closeWindow");
        (window as any).$chat.off("onMessageChat");
        (window as any).$chat.off("onMessageSuccess");
      } catch (error) {
        console.error("移除事件监听时发生错误:", error);
      }
    }

    // 清理客服系统实例
    if (customerServerRef.current) {
      try {
        // 如果客服系统有销毁方法，调用它
        if (customerServerRef.current.destroy) {
          customerServerRef.current.destroy();
        }
      } catch (error) {
        console.error("清理客服系统时发生错误:", error);
      }
    }
    modal.resolve(false);
    modal.hide();
  };

  const handleMaskClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleCancel();
    }
  };

  // 动态加载外部客服脚本
  useEffect(() => {
    if (!modal.visible) return;

    const loadCustomerScript = () => {
      // 检查脚本是否已经加载
      const existingScript = document.querySelector(
        'script[src="http://47.108.166.171/customerServer.js"]'
      );
      if (existingScript) {
        setIsScriptLoaded(true);
        initCustomerServer();
        return;
      }

      // 动态创建并加载脚本
      const script = document.createElement("script");
      script.src = "http://47.108.166.171/customerServer.js";
      script.async = true;

      script.onload = () => {
        console.log("客服脚本加载成功");
        setIsScriptLoaded(true);
        initCustomerServer();
      };

      script.onerror = () => {
        console.error("客服脚本加载失败");
      };

      const firstScript = document.getElementsByTagName("script")[0];
      if (firstScript && firstScript.parentNode) {
        firstScript.parentNode.insertBefore(script, firstScript);
      } else {
        document.head.appendChild(script);
      }
    };

    // 初始化客服系统
    const initCustomerServer = () => {
      try {
        // 等待 initCustomerServer 构造函数可用
        setTimeout(() => {
          if (typeof window !== 'undefined' && (window as any).initCustomerServer && typeof (window as any).initCustomerServer === 'function') {
            const option = {
              openUrl: "http://47.108.166.171", // 打开客服聊天框的地址
              token: "2a181a260c7d57e8a9626c470c9b8921", // token
              kefuid: "", // 默认为空自动对接客服
              isShowTip: false, // 不显示默认的联系客服按钮，我们在modal中自定义
              mobileIcon: "", // 手机端悬浮客服图片
              pcIcon: "", // pc端悬浮客服图片
              windowStyle: "center", // 普通中间弹窗样式
              domId: "customerServerTip",
              insertDomNode: "#customerModalContainer", // 修改为选择器字符串
              // 设置客户信息
              sendUserData: {
                uid: "1", // 用户id
                nickName: "", // 用户昵称
                phone: "", // 用户联系方式
                sex: "1", // 用户性别
                avatar: "", // 用户头像 URL地址
                openid: "", // 微信openid
              },
              // 设置默认打开推送产品
              productInfo: {
                store_name: "蒙奇 D 路飞",
                stock: "库存",
                sales: "122", // 销量
                ficti: "10", // 赠送
                price: "100",
                image: "", // 产品图片
                proUrl: "", // 产品链接
              },
            };

            customerServerRef.current = new (window as any).initCustomerServer(
              option
            );
            customerServerRef.current.init();

            // 添加客服系统事件监听
            if (typeof window !== 'undefined' && (window as any).$chat && typeof (window as any).$chat.on === 'function') {
              // 监听客服系统认证完成事件
              (window as any).$chat.on(
                "chatAuthAfter",
                function (instance: any) {
                  console.log("客服系统认证完成", instance);
                  customerServerRef.current = instance;
                }
              );

              // 监听关闭弹窗事件 - 当客服窗口关闭时同步关闭我们的 modal
              (window as any).$chat.on("closeWindow", function () {
                console.log("客服窗口关闭，同步关闭 modal");
                handleCancel();
              });

              // 监听消息回执事件（可选）
              (window as any).$chat.on("onMessageChat", function (data: any) {
                console.log("收到消息:", data);
              });

              // 监听登录成功事件（可选）
              (window as any).$chat.on("onMessageSuccess", function () {
                console.log("客服登录成功");
              });
            }

            // 自动打开客服窗口
            setTimeout(() => {
              if (customerServerRef.current) {
                customerServerRef.current.getCustomeServer();
              }
            }, 500);
          } else {
            console.error("initCustomerServer 构造函数不可用");
          }
        }, 100);
      } catch (error) {
        console.error("初始化客服系统时发生错误:", error);
      }
    };

    loadCustomerScript();

    // 清理函数
    return () => {
      // 移除客服系统事件监听
      if (typeof window !== 'undefined' && (window as any).$chat && typeof (window as any).$chat.off === 'function') {
        try {
          (window as any).$chat.off("chatAuthAfter");
          (window as any).$chat.off("closeWindow");
          (window as any).$chat.off("onMessageChat");
          (window as any).$chat.off("onMessageSuccess");
          console.log("已移除客服系统事件监听");
        } catch (error) {
          console.error("移除事件监听时发生错误:", error);
        }
      }

      // 清理客服系统实例
      if (customerServerRef.current) {
        try {
          if (customerServerRef.current.destroy) {
            customerServerRef.current.destroy();
          }
        } catch (error) {
          console.error("清理客服系统时发生错误:", error);
        }
      }
    };
  }, [modal.visible]);

  if (!modal.visible) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center  bg-black bg-opacity-50"
      onClick={handleMaskClick}
      ref={containerRef}
      id="customerModalContainer"
    >
   
    </div>
  );
});
export const showCustomerModal = () => {
  NiceModal.show(CustomerModal);
};
