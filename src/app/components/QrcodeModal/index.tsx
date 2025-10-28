"use client";
import React, { useState, useEffect, useRef } from "react";
import NiceModal, { useModal } from "@ebay/nice-modal-react";
import { QRCodeSVG } from "qrcode.react";
import { motion } from "framer-motion";
import { userPayOrder } from "../../(titleBack)/recharge/server/api";
import { toast } from "../BaseToast";
import useUserInfo from "../../hooks/user/useUserInfo";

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

const QrcodeModal = NiceModal.create(
  ({ url, no, payAmount }: { url: string; no: string; payAmount: number }) => {
    const modal = useModal();
    const [paymentStatus, setPaymentStatus] = useState<
      "pending" | "success" | "timeout"
    >("pending");
    const { mutate } = useUserInfo();
    const pollCountRef = useRef(0);
    const pollIntervalRef = useRef<NodeJS.Timeout | null>(null);
    const maxPollCount = 60; // 5分钟 = 60次 * 5秒

    const handleCancel = () => {
      // 清除轮询
      if (pollIntervalRef.current) {
        clearInterval(pollIntervalRef.current);
      }
      modal.resolve(false);
      modal.hide();
    };

    const handleMaskClick = (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) {
        handleCancel();
      }
    };

    // 支付状态轮询
    const pollPaymentStatus = async () => {
      try {
        const res = await userPayOrder(no);
        if (res.code === 0) {
          if (res.body.state === 1) {
            // 支付成功
            toast.success("支付成功", { id: "pay_success" });
            mutate();
            if (pollIntervalRef.current) {
              clearInterval(pollIntervalRef.current);
            }

            // 延迟1秒后关闭弹窗，让用户看到成功状态
            setTimeout(() => {
              modal.resolve(true);
              modal.hide();
            }, 1500);
            return;
          }
          // state === 0 是等待中，继续轮询
        }
      } catch (error) {}

      pollCountRef.current++;

      // 检查是否超时（5分钟，60次轮询）
      if (pollCountRef.current >= maxPollCount) {
        setPaymentStatus("timeout");
        if (pollIntervalRef.current) {
          clearInterval(pollIntervalRef.current);
        }

        // 延迟2秒后关闭弹窗
        setTimeout(() => {
          modal.resolve(false);
          modal.hide();
        }, 2000);
      }
    };

    // 开始轮询
    useEffect(() => {
      if (modal.visible && no) {
        // 立即执行一次
        pollPaymentStatus();

        // 每5秒轮询一次
        pollIntervalRef.current = setInterval(pollPaymentStatus, 5000);
      }

      return () => {
        if (pollIntervalRef.current) {
          clearInterval(pollIntervalRef.current);
        }
      };
    }, [modal.visible, no]);

    if (!modal.visible) {
      return null;
    }

    const getStatusContent = (payAmount: number) => {
      switch (paymentStatus) {
        case "success":
          return {
            title: "支付成功",
            subtitle: "支付已完成，正在跳转...",
            iconColor: "from-green-500 to-emerald-600",
            icon: (
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            ),
          };
        case "timeout":
          return {
            title: "支付超时",
            subtitle: "支付时间已超时，请重新发起支付",
            iconColor: "from-red-500 to-pink-600",
            icon: (
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            ),
          };
        default:
          return {
            title: "扫码支付",
            subtitle: `使用手机扫描二维码完成支付`,
            iconColor: "from-blue-500 to-purple-600",
            icon: (
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h4"
                />
              </svg>
            ),
          };
      }
    };

    const statusContent = getStatusContent(payAmount);

    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm px-4"
        onClick={handleMaskClick}
      >
        <motion.div
          className="w-full max-w-sm relative bg-gradient-to-br from-white via-blue-50 to-purple-50 rounded-3xl shadow-2xl border border-white/20 overflow-hidden"
          variants={modalVariants}
          initial="hidden"
          animate="visible"
        >
          {/* 装饰背景 */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full -translate-y-16 translate-x-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-pink-400/10 to-orange-400/10 rounded-full translate-y-12 -translate-x-12"></div>

          {/* 内容区域 */}
          <div className="relative z-10 p-6">
            {/* 关闭按钮 */}
            <button
              onClick={handleCancel}
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-white/80 hover:bg-white transition-all duration-200 shadow-lg hover:shadow-xl group"
            >
              <svg
                className="w-5 h-5 text-gray-600 group-hover:text-gray-800 transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* 标题区域 */}
            <div className="text-center mb-4 mt-4">
              <div
                className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${statusContent.iconColor} rounded-2xl flex items-center justify-center shadow-lg`}
              >
                {statusContent.icon}
              </div>

              <p className="text-gray-500 text-sm">{statusContent.subtitle} </p>
              <p className="text-gray-500 text-xl">
                仅需支付：
                <span className="text-red-500 text-3xl">{payAmount}</span>元
              </p>
              <p className="text-red-500 text-2xl">
                <span>请输入准确金额</span>
              </p>
              <p className="text-red-500 text-xl">输入错误将导致无法到账！</p>
            </div>

            {/* 二维码容器 - 只在pending状态显示 */}
            {paymentStatus === "pending" && (
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-white rounded-2xl shadow-xl border border-gray-100 relative">
                  {/* 四个角的装饰 */}
                  <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-blue-500 rounded-tl-lg"></div>
                  <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-blue-500 rounded-tr-lg"></div>
                  <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-blue-500 rounded-bl-lg"></div>
                  <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-blue-500 rounded-br-lg"></div>

                  <QRCodeSVG
                    value={url}
                    size={160}
                    level="M"
                    includeMargin={false}
                    fgColor="#1f2937"
                    bgColor="#ffffff"
                  />
                </div>
              </div>
            )}

            {/* 订单信息 */}
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4  border border-white/40">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-600">
                  订单号
                </span>
                <span className="text-sm font-mono text-gray-800 bg-gray-100 px-2 py-1 rounded-lg">
                  {no}
                </span>
              </div>
              {paymentStatus === "pending" && (
                <div className="flex justify-between items-center mt-2">
                  <span className="text-sm font-medium text-gray-600">
                    剩余时间
                  </span>
                  <span className="text-sm text-orange-600">
                    {Math.max(
                      0,
                      Math.ceil(
                        ((maxPollCount - pollCountRef.current) * 5) / 60
                      )
                    )}{" "}
                    分钟
                  </span>
                </div>
              )}
            </div>

            {/* 底部按钮 */}
            <div className="flex gap-4">
              <button
                onClick={handleCancel}
                className="flex-1 py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition-all duration-200 hover:shadow-lg"
              >
                关闭
              </button>
              {paymentStatus === "pending" && (
                <button
                  onClick={() => {
                    // 手动检查支付状态
                    pollPaymentStatus();
                  }}
                  className="flex-1 py-3 px-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-xl font-medium transition-all duration-200 hover:shadow-lg transform hover:scale-105"
                >
                  已完成支付
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    );
  }
);

export const showQrcodeModal = ({
  url,
  no,
  payAmount,
}: {
  url: string;
  no: string;
  payAmount: number;
}) => {
  NiceModal.show(QrcodeModal, {
    url,
    no,
    payAmount,
  });
};
