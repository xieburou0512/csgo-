"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

import BaseInput from "@/app/components/BaseInput";

import { useRouter } from "next/navigation";
import { useUserLogin } from "~/src/app/hooks/user/useUserLogin";
import { toast } from "~/src/app/components/BaseToast";
import JTCodeInput from "~/src/app/components/JTCodeInput";
import JTImage from "~/src/app/components/JTImage";
import getImageUrl from "~/src/utils/image";
import { getInviteCode } from "~/src/utils/inviteCode";

const UserRegister = () => {
  const router = useRouter();
  const { registerForm, setRegisterForm, register } = useUserLogin();

  const code = getInviteCode();
  const [errors, setErrors] = useState({
    phone: "",
    password: "",
    confirmPassword: "",
    code: "",
    ref_code: "",
  });

  const validate = () => {
    const newErrors = {
      phone: "",
      password: "",
      confirmPassword: "",
      code: "",
      ref_code: "",
    };
    let isValid = true;

    const phoneRegex = /^1[3-9]\d{9}$/;
    if (!registerForm.phone || !phoneRegex.test(registerForm.phone)) {
      newErrors.phone = "请输入有效的手机号";
      isValid = false;
    }

    if (registerForm.password.length < 8) {
      newErrors.password = "密码长度不能少于8位";
      isValid = false;
    }

    if (registerForm.password !== registerForm.confirmPassword) {
      newErrors.confirmPassword = "两次输入的密码不一致";
      isValid = false;
    }

    if (!registerForm.code) {
      newErrors.code = "请输入验证码";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };
  useEffect(()=>{
    if(code){
      setRegisterForm((prev) => ({ ...prev, ref_code: code }));
    }
  }, [code]);
  const handleSubmit = async () => {
    if (validate()) {
      try {
        const res = await register();
        if (res) {
          toast.success("注册成功!", { id: "user_register_success" });
          router.push("/");
        }
      } catch (error: any) {
        toast.error(error.message || "注册失败", { id: "user_register_error" });
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setRegisterForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const formFields = [
    {
      name: "phone",
      label: "手机号",
      placeholder: "请输入手机号",
      type: "text",
    },
    {
      name: "password",
      label: "密码",
      placeholder: "请输入密码",
      type: "password",
    },
    {
      name: "confirmPassword",
      label: "确认密码",
      placeholder: "请再次输入密码",
      type: "password",
    },
    {
      name: "code",
      label: "验证码",
      placeholder: "请输入验证码",
      type: "text",
    },
    {
      name: "ref_code",
      label: "邀请码",
      placeholder: "请输入邀请码",
      type: "text",
    },
  ];

  return (
    <div className="flex flex-col items-center relative pt-20">
      <h1 className="text-2xl font-bold text-white mb-8 ">
        用户注册
      </h1>
      <div className="flex flex-col items-center gap-2">
        {formFields.map((field) => (
          <div className="h-14" key={field.name}>
            <div className="flex gap-1 ">
              <span className="w-16 text-right mt-2.5 text-base  text-[#A5B1BA]">
                {field.label}
              </span>
              {field.name === "code" ? (
                <JTCodeInput
                  name="code"
                  value={registerForm.code}
                  onChange={handleChange}
                  className="w-[15.125rem] h-[2.875rem]"
                  phone={registerForm.phone}
                />
              ) : (
                <BaseInput
                  name={field.name}
                  value={registerForm[field.name as keyof typeof registerForm]}
                  onChange={handleChange}
                  bgImage={getImageUrl("baseModal/input.png")}
                  containerClassName="w-[15.125rem] h-[2.875rem]"
                  placeholder={field.placeholder}
                  className="text-sm  pl-1 text-[#A5B1BA]"
                  type={field.type}
                  error={errors[field.name as keyof typeof errors] || ""}
                />
              )}
            </div>
          </div>
        ))}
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

export default UserRegister;
