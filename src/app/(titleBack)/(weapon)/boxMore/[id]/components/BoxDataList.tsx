import Box from "~/src/app/(titleBack)/openBox/components/Box";
import useBoxData from "~/src/app/(titleBack)/openBox/hooks/useBoxData";
import { useUserHeight } from "~/src/app/hooks/useUserHeight";

const BoxDataList = () => {
  const { boxData, isLoading } = useBoxData({});
  const { userHeight } = useUserHeight();

  return (
    <div className=" pt-3">
      <div
        className="relative w-full flex flex-wrap justify-around gap-y-5  no-scrollbar overflow-y-auto"
        style={{ height: `calc(${userHeight}px - 11.5625rem)` }}
      >
        {isLoading && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center z-10 rounded-lg">
            <div className="w-12 h-12 border-4 border-t-transparent border-yellow-400 rounded-full animate-spin"></div>
          </div>
        )}
        {boxData?.drops?.map((item, index) => (
          <Box
            key={index}
            level={item.item_info.custom_rarity}
            className=" w-[7.125rem] h-[7.6875rem]"
            weapon={item.item_info.icon_url}
            id={index}
            type={2}
            active={true}
            name={item.item_info.market_name_cn}
            price={item.price}
          />
        ))}
      </div>
    </div>
  );
};
export default BoxDataList;
