"use client";
import Image from "next/image";
import JTImage from "~/src/app/components/JTImage";
import LayeredImage from "~/src/app/components/LayeredImage";
import BaseIcon from "~/src/app/components/BaseIcon";
import BaseProgress from "~/src/app/components/BaseProgress";
import useUserInfo from "~/src/app/hooks/user/useUserInfo";
import { showEditNameModal } from "./EditNameModal";
import { useMemo, useRef } from "react";
import useUpload from "~/src/app/components/Uplodal/hooks/useUpload";
import getImageUrl from "~/src/utils/image";
import JTCSImage from "~/src/app/components/JTCSImage";
import { showEditCodeModal } from "./EditCodeModal";
import Link from "next/link";
import UserAvatar from "~/src/app/components/UserAvatar";
const UserProfile = () => {
  const { userInfo } = useUserInfo();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { upload, loading } = useUpload();

  const editAvatar = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      upload(file);
    }
    // clear value to allow re-uploading the same file
    event.target.value = "";
  };

  const progress = useMemo(() => {
    if (!userInfo) return 0;
    if (
      !userInfo.viplevel_level_current_charge &&
      !userInfo.viplevel_level_max_amount
    )
      return 0;
    if (
      userInfo.viplevel_level_current_charge /
        userInfo.viplevel_level_max_amount >
      100
    ) {
      return 100;
    } else if (
      userInfo.viplevel_level_current_charge /
        userInfo.viplevel_level_max_amount <
      0
    )
      return 0;
    return (
      userInfo.viplevel_level_current_charge /
      userInfo.viplevel_level_max_amount
    );
  }, [userInfo]);

  const vipLevel = useMemo(() => {
    if (!userInfo) return 0;
    return userInfo.viplevel_level + 1;
  }, [userInfo]);

  if (!userInfo) return null;
  return (
    <>
      <JTImage
        src={getImageUrl("profile/headerBg.png")}
        alt="bg"
        className="w-full h-[7.625rem] mt-6"
      >
        <div className="w-full h-full p-4 flex items-center text-white">
          <UserAvatar
            avatarUrl={userInfo.profile.headicon}
            vipUrl={
              userInfo.viplevel_brand_border === ""
                ? getImageUrl("header/user.png")
                : userInfo.viplevel_brand_border
            }
            width="2.875rem"
            vipWidth="4.0625rem"
            edit={true}
            onClick={editAvatar}
            loading={loading}
          />
          <div className="flex flex-col flex-1 ml-2 text-lg font-bold">
            <div className="flex items-center gap-1 ">
              {userInfo.nick_name ? userInfo.nick_name : "马上就出金"}
              <img
                src={getImageUrl("icons/changeIcon.png")}
                alt="change"
                className="w-5 h-5 cursor-pointer"
                onClick={() => {
                  showEditNameModal(userInfo.nick_name || "");
                }}
              />
            </div>
            <div className="flex items-center gap-1 text-xs">
              邀请人：{userInfo.promotion_user}
              {!userInfo.promotion_user && (
                <div
                  className="flex items-center gap-1 cursor-pointer"
                  onClick={() => {
                    showEditCodeModal();
                  }}
                >
                  立即绑定
                </div>
              )}
            </div>
            <div className=" flex items-center">
              <BaseProgress progress={progress} />
              <JTImage
                src={getImageUrl("profile/vipBg.png")}
                alt="vip"
                className="w-[2.9375rem] h-[1.3125rem]"
              >
                <div className="w-full flex justify-center items-center text-xs h-full">
                  {vipLevel < 10 ? "VIP" + vipLevel : "MAX"}
                </div>
              </JTImage>
            </div>
          </div>
          <Link
            href="/vip"
            className="flex items-center h-full w-[2.3125rem] justify-center"
          >
            <JTCSImage
              src={getImageUrl("profile/more.png")}
              width={54}
              height={68}
              unoptimized={true}
              className="w-[1.6875rem]"
              alt="more"
            />
          </Link>
        </div>
      </JTImage>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/png, image/jpeg, image/gif"
      />
    </>
  );
};
export default UserProfile;
