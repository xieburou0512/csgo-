"use client";
import Image from "next/image";
import BaseInput from "@/app/components/BaseInput";
import { useState } from "react";
import { toast } from "~/src/app/components/BaseToast";
import JTCodeInput from "@/app/components/JTCodeInput";
import JTImage from "~/src/app/components/JTImage";
import getImageUrl from "~/src/utils/image";
import { editUserRealNamePost } from "../server";
import { useRouter } from "next/navigation";
import JTCSImage from "~/src/app/components/JTCSImage";

const RealNamePage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    idCard: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    idCard: "",
  });

  const validate = () => {
    const newErrors = { name: "", idCard: "" };
    let isValid = true;

    if (!formData.name) {
      newErrors.name = "请输入姓名";
      isValid = false;
    }

    const idCardRegex = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/;
    if (!formData.idCard || !idCardRegex.test(formData.idCard)) {
      newErrors.idCard = "请输入有效的身份证号";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async () => {
    if (validate()) {
      try {
        const res = await editUserRealNamePost({
          name: formData.name,
          idcard: formData.idCard,
        });
        if (res.code === 0) {
          router.push("/");
          toast.success("认证成功!", { id: "real_name_success" });
        } else {
          toast.error(res.body.result || "认证失败!", { id: "real_name_error" });
        }
      } catch (error: any) {
        toast.error(error.body.result || "认证失败!", { id: "real_name_error" });
      }
    }
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const formFields = [
    { name: "name", label: "姓名", placeholder: "请输入姓名" },
    { name: "idCard", label: "身份证", placeholder: "请输入身份证号" },
  ];

  return (
    <>
      <div className="flex flex-col items-center relative ">
        <div className="flex items-center gap-3 mt-20">
          <JTCSImage
            src={getImageUrl("realName/error.png")}
            alt="error"
            width={114}
            height={96}
            className="w-[3.5625rem] h-auto"
            sizes="100vw"
            unoptimized={true}
          />
          <div className="w-[11.375rem] text-sm  text-[#C8C7BC] leading-[1.125rem]">
            完成实名认证后才可继续充值， 请勿随意填写他人身份信息，
            以免造成充值失效
          </div>
        </div>
        <div className="flex flex-col items-center gap-2 mt-6">
          {formFields.map((field) => (
            <div className="h-14" key={field.name}>
              <div className="flex gap-1">
                <span className="w-16 text-right text-base mt-2.5  text-[#A5B1BA]">
                  {field.label}
                </span>

                <BaseInput
                  name={field.name}
                  value={formData[field.name as keyof typeof formData]}
                  onChange={handleChange}
                  bgImage={getImageUrl("baseModal/input.png")}
                  containerClassName="w-[15.125rem] h-[2.875rem]"
                  placeholder={field.placeholder}
                  className="text-sm  pl-1 text-[#A5B1BA]"
                  type="text"
                  error={errors[field.name as keyof typeof errors]}
                />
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

        {/* <div
          className="flex flex-col  mb-20 mt-5 relative items-center justify-center w-[7.625rem] h-[3.875rem] cursor-pointer"
          onClick={handleSubmit}
        >
          <JTCSImage src={Btn} alt="btn" className="absolute inset-0" width={1920} height={1080} sizes="100vw"/>
          <span className="relative text-white text-2xl ">
            确定
          </span>
        </div> */}
      </div>
    </>
  );
};

export default RealNamePage;
