import Box from "../../openBox/components/Box";
import { ShopItemType } from "../server/type";
import { showShopBuyModal } from "./ShopBuyModal";

interface ShopListProps {
  shopList: ShopItemType[];
  isLoading: boolean;
  loadingMore: boolean;
  hasMore: boolean;
  scrollRef: React.RefObject<HTMLDivElement>;
}

const ShopList = ({ shopList, isLoading, loadingMore, hasMore, scrollRef }: ShopListProps) => {
  const BuyItem = async (item: ShopItemType) => {
    showShopBuyModal({item});
  };

  // 加载状态组件
  const LoadingSpinner = () => (
    <div className="flex justify-center items-center py-4 text-blue-500 text-sm">
      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
      <span className="ml-2 text-gray-500">加载中...</span>
    </div>
  );

  // 空状态组件
  const EmptyState = () => (
    <div className="flex flex-col justify-center items-center py-8 text-gray-500">
      <div className="text-4xl mb-2">📦</div>
      <div className="text-lg">暂无商品</div>
      <div className="text-sm">请稍后再试或调整搜索条件</div>
    </div>
  );

  // 无更多数据提示
  const NoMoreData = () => (
    <div className="flex justify-center items-center py-4 text-gray-500">
      <span>暂无更多数据</span>
    </div>
  );

  // 初始加载状态
  if (isLoading) {
    return (
      <div className="flex flex-wrap justify-center items-start gap-2 h-[calc(var(--vh,1vh)*100-11.0625rem)] gap-y-5 pb-5 overflow-y-auto no-scrollbar">
        <LoadingSpinner />
      </div>
    );
  }

  // 空状态
  if (!shopList || shopList.length === 0) {
    return (
      <div className="flex flex-wrap justify-center items-start gap-2 h-[calc(var(--vh,1vh)*100-11.0625rem)] gap-y-5 pb-5 overflow-y-auto no-scrollbar">
        <EmptyState />
      </div>
    );
  }

  return (
    <div 
      ref={scrollRef}
      className="flex flex-wrap justify-center items-start gap-2 h-[calc(var(--vh,1vh)*100-11.0625rem)] gap-y-5 pb-5 overflow-y-auto no-scrollbar"
    >
      {shopList.map((item) => (
        <div className="flex justify-center items-center" key={item.id}>
          <Box
            weapon={item.item_info.icon_url}
            level={item.item_info.custom_rarity || "e4ae39"}
            name={item.item_info.market_name_cn}
            price={item.price}
            type={2}
            className="w-[6.25rem] aspect-[110/123]"
            active={true}
            onChange={() => {
              BuyItem(item);
            }}
          />
        </div>
      ))}
      
      {/* 加载更多状态 */}
      {loadingMore && <LoadingSpinner />}
      
      {/* 无更多数据提示 */}
      {!hasMore && shopList.length > 0 && <NoMoreData />}
    </div>
  );
};

export default ShopList;
