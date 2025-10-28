"use client";
import BaseInput from "@/app/components/BaseInput";
import Image from "next/image";
import { useState } from "react";

import { editUserPost } from "../server";
import useUserInfo from "~/src/app/hooks/user/useUserInfo";
import { toast } from "~/src/app/components/BaseToast";
import { useUserLogin } from "~/src/app/hooks/user/useUserLogin";
import { useRouter } from "next/navigation";
import { showLoginModal } from "~/src/app/components/LoginModal";
import JTCodeInput from "~/src/app/components/JTCodeInput";
import JTImage from "~/src/app/components/JTImage";
import getImageUrl from "~/src/utils/image";
const EditUser = () => {
  const { userInfo } = useUserInfo();
  const router = useRouter();
  // 模拟获取的用户手机号
  const { logout } = useUserLogin();
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
    code: "",
  });

  const [errors, setErrors] = useState({
    password: "",
    confirmPassword: "",
    code: "",
  });

  const validate = () => {
    const newErrors = { password: "", confirmPassword: "", code: "" };
    let isValid = true;

    if (!formData.password) {
      newErrors.password = "请输入新密码";
      isValid = false;
    } else if (formData.password.length < 6) {
      newErrors.password = "密码长度不能少于6位";
      isValid = false;
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "两次输入的密码不一致";
      isValid = false;
    }

    if (!formData.code) {
      newErrors.code = "请输入验证码";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async () => {
    if (!userInfo?.phone) {
      toast("请先绑定手机号", { id: "edit_user_error" });
      return;
    }
    if (validate()) {
      try {
        const res = await editUserPost({
          phone: userInfo.phone,
          code: formData.code,
          password: formData.password,
        });
        if (res.code === 0) {
          toast.success("密码修改成功!", { id: "edit_user_success" });
          logout();
          router.back();
          setTimeout(() => {
            showLoginModal();
          }, 1000);
        }
      } catch (error: any) {
        toast.error("修改失败", { id: "edit_user_error" });
      }
      // 在这里处理表单提交逻辑
    }
  };

  const handleGetCode = () => {
    toast.loading(`验证码已发送至 ${userInfo?.phone}`, {
      id: "edit_user_success",
    });
    // 在这里处理获取验证码逻辑
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <div className="min-h-[31.25rem] flex flex-col items-center relative gap-5">
      <span className=" text-[#A5B1BA] text-4xl mt-20 ">
        修改密码
      </span>
      <div className="flex flex-col items-center gap-2">
        {/* 新密码 */}
        <div className="h-14">
          <div className="flex gap-1">
            <span className="w-16 text-right text-base mt-2.5  text-[#A5B1BA]">
              新密码
            </span>
            <BaseInput
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              bgImage={getImageUrl("baseModal/input.png")}
              containerClassName="w-[15.125rem] h-[2.875rem]"
              placeholder="请输入新密码"
              className="text-sm  pl-1 text-[#A5B1BA]"
              error={errors.password}
            />
          </div>
        </div>
        {/* 确认密码 */}
        <div className="h-14">
          <div className="flex gap-1">
            <span className="w-16 text-right text-base mt-2.5  text-[#A5B1BA]">
              确认密码
            </span>
            <BaseInput
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              bgImage={getImageUrl("baseModal/input.png")}
              containerClassName="w-[15.125rem] h-[2.875rem]"
              placeholder="请再次输入新密码"
              className="text-sm  pl-1 text-[#A5B1BA]"
              error={errors.confirmPassword}
            />
          </div>
        </div>
        {/* 手机号显示 */}
        <div className="h-14">
          <div className="flex gap-1 items-center">
            <span className="w-16 text-right text-base  text-[#A5B1BA]">
              手机号
            </span>
            <div className="w-[15.125rem] h-[2.875rem] flex items-center">
              <span className="text-base  text-white">
                {userInfo?.phone}
              </span>
            </div>
          </div>
        </div>
        {/* 验证码 */}
        <div className="h-14">
          <div className="flex gap-1">
            <span className="w-16 text-right text-base mt-2.5  text-[#A5B1BA]">
              验证码
            </span>
            <div className="flex items-start">
              <JTCodeInput
                name="code"
                value={formData.code}
                onChange={handleChange}
                className="w-[15.125rem] h-[2.875rem]"
                phone={userInfo?.phone || ""}
              />
            </div>
          </div>
        </div>
      </div>
      <JTImage
          src={getImageUrl("realName/btn.png")}
          alt="btn"
          className="w-[8.625rem] h-[3.375rem] cursor-pointer"
          onClick={handleSubmit}
        />
    </div>
  );
};
export default EditUser;
