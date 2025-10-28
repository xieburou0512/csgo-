"use client";
import React, { useEffect, useState } from "react";
import NiceModal, { useModal } from "@ebay/nice-modal-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import JTImage from "~/src/app/components/JTImage";
import ModalBg from "@/assets/bag/modalBg.png";
import { Select, SelectSection, SelectItem } from "@heroui/select";
import useUserInfo from "~/src/app/hooks/user/useUserInfo";
import { toast } from "~/src/app/components/BaseToast";
import { serverWithdraw } from "../server/api";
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


const BagModal = NiceModal.create(({ uids }: { uids: string[] }) => {
  const router = useRouter();
  const modal = useModal();
  const { userInfo, mutate } = useUserInfo();
  const [loading, setLoading] = useState(false);
  const [selectedSteamUrl, setSelectedSteamUrl] = useState<string>("");
  const handleCancel = () => {
    modal.resolve(false);
    modal.hide();
  };

  const handleExtract = async () => {
    if (!selectedSteamUrl) {
      // 可以在这里添加提示用户选择Steam链接的逻辑
      toast.error("请选择Steam链接");
      return;
    }
    
    setLoading(true);

    try {
      const res = await serverWithdraw({
        uids: uids,
        tradeurl: selectedSteamUrl
      });
      
      if (res.code === 0) {
        toast.success("提货成功!", { id: "withdraw" });
        modal.resolve({ success: true, message: "提货成功" });
      } else {
        toast.error(res.message || "提货失败");
        modal.resolve({ success: false, message: res.message || "提货失败" });
      }
    } catch (error: any) {
      toast.error(error.message || "提货失败");
      modal.resolve({ success: false, message: error.message || "提货失败" });
    } finally {
      setLoading(false);
      modal.hide();
    }
  };
  const [options, setOptions] = useState<{ key: string; label: string; value: string }[]>([
    {
      key: "1",
      label: "主号",
      value: "",
    },
    {
      key: "2",
      label: "副一",
      value: "",
    },
    {
      key: "3",
      label: "副二",
      value: "",
    },
  ]);
  useEffect(() => {
    if (userInfo?.profile.tradeurl) {
      try {
        const tradeUrl = JSON.parse(userInfo?.profile.tradeurl);
        
        // 确保 tradeUrl 是一个数组
        if (Array.isArray(tradeUrl)) {
          const labels = ["主号", "副一", "副二"];
          const newOptions = [];
          
          // 只为有实际URL的账号创建选项
          for (let i = 0; i < tradeUrl.length && i < labels.length; i++) {
            if (tradeUrl[i] && tradeUrl[i].trim() !== "") {
              newOptions.push({
                key: (i + 1).toString(),
                label: labels[i],
                value: tradeUrl[i],
              });
            }
          }
          
          setOptions(newOptions);
        }
      } catch (error) {
        // 解析失败时设置为空数组
        setOptions([]);
      }
    }else{
      setOptions([]);
    }
  }, [userInfo?.profile.tradeurl]);
  const handleMaskClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleCancel();
    }
  };

  if (!modal.visible) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center  bg-black bg-opacity-50"
      onClick={handleMaskClick}
    >
      <motion.div
        className="w-[22.25rem] h-auto px-[1.625rem] relative"
        variants={modalVariants}
        initial="hidden"
        animate="visible"
      >
        <JTImage
          src={ModalBg}
          alt="modalBg"
          className="w-[19rem] h-[12.75rem]"
          childrenClassName="p-10 justify-between flex flex-col"
        >
          <span className="text-[#68F5F8]">选择您的交易链接</span>
          <Select 
            className="max-w-xs " 
            size="sm" 
            placeholder="选择提取链接" 
            color="primary"
            aria-label="选择Steam交易链接"
            onSelectionChange={(keys) => {
              if (keys !== "all" && keys instanceof Set) {
                if (keys.size > 0) {
                  const selectedKey = Array.from(keys)[0]; // 获取第一个选中的key
                  const selected = options.find(option => option.key === selectedKey);
                  setSelectedSteamUrl(selected?.value || "");
                } else {
                  // 没有选择任何项时，清空选中的URL
                  setSelectedSteamUrl("");
                }
              }
            }}
          >
            {options.length > 0 ? (
              options.map((option) => (
                <SelectItem className="text-white" key={option.key}>
                  {option.label}
                </SelectItem>
              ))
            ) : (
              <SelectItem className="text-white" key="no-steam" >
                请先绑定Steam链接
              </SelectItem>
            )}
          </Select>
          <div className="w-full flex justify-end gap-5">
            <span className="text-[#AE2525] cursor-pointer" onClick={handleCancel}>取消</span>
            <span 
              className={`text-[#68F5F8] cursor-pointer ${loading ? 'opacity-50' : ''}`} 
              onClick={loading ? undefined : handleExtract}
            >
              {loading ? '提取中...' : '提取'}
            </span>
          </div>
        </JTImage>
      </motion.div>
    </div>
  );
});
export const showBagModal = ({ uids }: { uids: string[] }) => {
  return NiceModal.show(BagModal, { uids });
};
