"use client";
import BaseInput from "../BaseInput";
import Input_Png from "@/assets/baseModal/input.png";
import CodeBg from "@/assets/baseCode/codeBg.png";
import { useState } from "react";
import JTImage from "../JTImage";
import api, { KYData } from "~/src/service";
import { toast } from "../BaseToast";
import { useCountDown } from "ahooks";

interface JTCodeInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  phone: string;
  name?: string;
}

const JTCodeInput = ({
  value,
  onChange,
  className,
  phone,
  name,
}: JTCodeInputProps) => {
  const [targetDate, setTargetDate] = useState<number>();
  const [countdown] = useCountDown({
    targetDate,
  });

  const handleSendCode = async () => {
    if (countdown > 0) return;

    if (!phone) {
      toast.error("请输入手机号", { id: "phone" });
      return;
    }
    try {
      // 使用安全的前端API代理端点，避免暴露后端API
      await api
        .post("send-sms", {
          body: JSON.stringify({ phone }),
        })
        .json<KYData<any>>();
      toast.success("发送验证码成功", { id: "sendCode" });
      setTargetDate(Date.now() + 60000); // Start 60-second countdown
    } catch (error: any) {
      if (error.code === 101 || error.code === 429) {
        // 如果是频率限制错误，也开始倒计时
        setTargetDate(Date.now() + 60000);
      }
      toast.error(error.message || "发送验证码失败", { id: "sendCode" });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e); // Call parent's onChange handler
  };

  return (
    <div className={`flex items-center ${className}`}>
      <BaseInput
        bgImage={Input_Png.src}
        containerClassName="h-full w-full"
        placeholder="请输入验证码"
        type="text"
        topClassName="h-full w-3/5 "
        value={value}
        maxLength={4}
        onChange={onChange}
        name={name}
      />
      <JTImage
        src={CodeBg}
        alt="codeBg"
        className="w-2/5 h-full"
        childrenClassName={`flex items-center justify-center text-white/70 text-xs ${
          countdown > 0 ? "cursor-not-allowed" : "cursor-pointer"
        }`}
        onClick={handleSendCode}
      >
        {countdown > 0
          ? `${Math.round(countdown / 1000)}s 后重发`
          : "发送验证码"}
      </JTImage>
    </div>
  );
};
export default JTCodeInput;
