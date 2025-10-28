import Shows from "@/assets/header/shows.png";
import Tool from "@/assets/header/tool.png";
import Icon1 from "@/assets/header/icon1.png";
import Icon2 from "@/assets/header/icon2.png";

import { useRouter } from "next/navigation";
import JTImage from "../../JTImage";
import useUserInfo from "~/src/app/hooks/user/useUserInfo";
const RightMain = () => {
  const router = useRouter();
  const settingBtn = () => {
    router.push("/profile");
  };
  const { userInfo } = useUserInfo();
  return (
    <div className="flex items-center gap-1">
      <div className=" pl-1 flex gap-1 text-[0.625rem] font-bold text-white font-mono">
        <JTImage src={Shows} className="w-[5.5rem] h-[2.25rem]" alt="shows">
          <div className="flex items-center pl-2 w-full h-full gap-0.5">
            <JTImage
              src={Icon1}
              className="w-[0.75rem] h-[0.8125rem]"
              alt="icon1"
            ></JTImage>
            {userInfo?.profile.diamond}
          </div>
        </JTImage>
        <JTImage src={Shows} className="w-[5.5rem] h-[2.25rem]" alt="shows">
          <div className="flex items-center pl-2 w-full h-full gap-0.5 text-money">
            <JTImage
              src={Icon2}
              className="w-[0.75rem] h-[0.8125rem]"
              alt="icon2"
            ></JTImage>
            {userInfo?.asset.balance}
          </div>
        </JTImage>
      </div>
      <JTImage
        src={Tool}
        className="w-[2.6875rem] h-[2.4375rem] cursor-pointer"
        alt="tool"
        onClick={settingBtn}
      ></JTImage>
    </div>
  );
};
export default RightMain;
