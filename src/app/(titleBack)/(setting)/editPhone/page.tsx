"use client";
import BaseInput from "@/app/components/BaseInput";
import { useState } from "react";

import useUserInfo from "~/src/app/hooks/user/useUserInfo";
import { editUserPhonePost } from "../server";
import { toast } from "~/src/app/components/BaseToast";
import { useRouter } from "next/navigation";
import JTCodeInput from "~/src/app/components/JTCodeInput";
import JTImage from "~/src/app/components/JTImage";
import getImageUrl from "~/src/utils/image";
const EditPhone = () => {
  // 模拟获取的用户手机号
  const { userInfo, mutate } = useUserInfo();
  const router = useRouter();
  const [formData, setFormData] = useState({
    newPhone: "",
    code: "",
  });

  const [errors, setErrors] = useState({
    newPhone: "",
    code: "",
  });

  const validate = () => {
    const newErrors = { newPhone: "", code: "" };
    let isValid = true;

    const phoneRegex = /^1[3-9]\d{9}$/;
    if (!formData.newPhone || !phoneRegex.test(formData.newPhone)) {
      newErrors.newPhone = "请输入有效的新手机号";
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
    if (validate()) {
      if (!userInfo?.phone) {
        toast("请先绑定手机号", { id: "edit_phone_error" });
        return;
      }
      try {
        const res = await editUserPhonePost({
          phone: formData.newPhone,
          code: formData.code,
        });
        if (res.code === 0) {
          toast.success("手机号修改成功!", { id: "edit_phone_success" });
          mutate();
          router.back();
        }
      } catch (error: any) {
        toast.error(error.message || "修改失败", { id: "edit_phone_error" });
      }
    }
  };

  const handleGetCode = () => {
    toast.loading(`验证码已发送至 ${userInfo?.phone}`, {
      id: "edit_phone_success",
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
    <div className="min-h-[31.25rem] flex flex-col items-center relative  gap-5">
      <span className=" text-[#A5B1BA] text-4xl mt-20">
        修改手机
      </span>
      <div className="flex flex-col items-center gap-2">
        {/* 旧手机号显示 */}
        <div className="h-14">
          <div className="flex gap-1 items-center">
            <span className="w-16 text-right text-base  text-[#A5B1BA]">
              原手机号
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
        {/* 新手机号 */}
        <div className="h-14">
          <div className="flex gap-1">
            <span className="w-16 text-right text-base mt-2.5  text-[#A5B1BA]">
              新手机号
            </span>
            <BaseInput
              name="newPhone"
              type="text"
              value={formData.newPhone}
              onChange={handleChange}
              bgImage={getImageUrl("baseModal/input.png")}
              containerClassName="w-[15.125rem] h-[2.875rem]"
              placeholder="请输入新手机号"
              className="text-sm  pl-1 text-[#A5B1BA]"
              error={errors.newPhone}
            />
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
export default EditPhone;
