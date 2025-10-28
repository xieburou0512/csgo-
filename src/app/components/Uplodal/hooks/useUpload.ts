import { useState } from "react";
import { getOssSign, editAvatar } from "../server/api";
import { useRequest } from "ahooks";
import { toast } from "../../BaseToast";
import useUserInfo from "~/src/app/hooks/user/useUserInfo";
import { v4 as uuidv4 } from "uuid";

const useUpload = () => {
  const [loading, setLoading] = useState(false);
  const { mutate } = useUserInfo();

  const { runAsync: serverEditAvatar } = useRequest(editAvatar, {
    manual: true,
    onSuccess: () => {
      toast.success("修改成功");
      mutate(); // 重新获取用户信息
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  const upload = async (file: File) => {
    setLoading(true);
    try {
      const fileExtension = file.name.split(".").pop() || "png";
      const newFilename = `${uuidv4()}.${fileExtension}`;
      const newFile = new File([file], newFilename, { type: file.type });

      const res = await getOssSign({ filename: newFile.name });
      const { signed_url, file_url } = res.body;
    
      const uploadResponse = await fetch(signed_url, {
        method: "PUT",
        body: newFile,
        headers: {
          "Content-Type": newFile.type,
        },
      });

      if (!uploadResponse.ok) {
        throw new Error("上传到OSS失败");
      }

      await serverEditAvatar({ headicon: process.env.NEXT_PUBLIC_OSS_URL + file_url });
    } catch (error: any) {
      toast.error(error.message || "上传失败");
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    upload,
  };
};

export default useUpload;