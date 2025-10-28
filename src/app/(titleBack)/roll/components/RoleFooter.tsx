"use client";
import JTImage from "~/src/app/components/JTImage";
import useRollRoomUser from "../hooks/useRollRoomUser";
import LayeredImage from "~/src/app/components/LayeredImage";
import UserBg from "@/assets/roll/list/userBg.png";
import { useRef, useEffect } from "react";
import { useScroll } from "ahooks";
import getImageUrl from "~/src/utils/image";

const RoleFooter = ({
  official,
  joiners_count,
  isShow,
  setIsShow,
}: {
  official: number;
  joiners_count: number;
  isShow: boolean;
  setIsShow: (isShow: boolean) => void;
}) => {
  const { data, isLoading, hasMore, loadMore } = useRollRoomUser();
  const scrollRef = useRef<HTMLDivElement>(null);
  const scroll = useScroll(scrollRef);

  // 监听滚动，到达底部时加载更多
  useEffect(() => {
    if (!scroll || !scrollRef.current || !isShow) return;
    
    const { top } = scroll;
    const scrollElement = scrollRef.current;
    const { scrollHeight, clientHeight } = scrollElement;
    
    // 当滚动到距离底部50px时，触发加载更多
    if (scrollHeight - (top + clientHeight) < 50 && hasMore && !isLoading) {
      loadMore();
    }
  }, [scroll, hasMore, isLoading, loadMore, isShow]);

  return (
    <div className=" absolute bottom-0 z-20 w-full">
      <JTImage
        src={official === 2 ? getImageUrl('roll/detail/footerBg.png') : getImageUrl('roll/detail/footerBg2.png')}
        alt="footerBg"
        className={`w-full h-[4.125rem] cursor-pointer  z-20 ${
          isShow ? "translate-y-5" : "translate-y-0"
        }`}
        childrenClassName="flex items-center justify-center"
        onClick={() => setIsShow(!isShow)}
      >
        <div className="flex items-center justify-center text-2xl">
          参与玩家:
          <span className="text-primary">{joiners_count}</span>
        </div>
      </JTImage>
      <div
        ref={scrollRef}
        className={`w-full  overflow-y-auto no-scrollbar duration-300 transform-all ${
          isShow ? "h-[50vh]" : "h-0"
        }`}
        style={{
          backgroundImage: `url(${getImageUrl('roll/detail/footerMain.png')})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className=" grid grid-cols-3 px-10 py-10 gap-5">
          {data?.map((item, index) => (
            <div key={`user-${item.user.uid}-${index}`} className="flex flex-col items-center justify-center overflow-hidden">
              <LayeredImage
                bg={UserBg}
                alt={"User"}
                width={"5rem"}
                borderWidth="0.125rem"
                avatar={item.user.profile.headicon}
              />
            </div>
          ))}
        </div>
        
        {/* 加载状态 */}
        {isLoading && isShow && (
          <div className="w-full text-center py-4 text-gray-400">
            加载中...
          </div>
        )}
        
        {/* 没有更多数据时显示 */}
        {!hasMore && data && data.length > 0 && isShow && (
          <div className="w-full text-center py-4 text-gray-400">
            没有更多数据了
          </div>
        )}
      </div>
    </div>
  );
};
export default RoleFooter;
