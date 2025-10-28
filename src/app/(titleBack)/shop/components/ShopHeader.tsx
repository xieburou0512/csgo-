import JTImage from "~/src/app/components/JTImage";
import BaseSearch from "~/src/app/components/BaseSearch";
import getImageUrl from "~/src/utils/image";

interface ShopHeaderProps {
  searchValue: string;
  setSearchValue: (value: string) => void;
  handleSearch: () => void;
  price: boolean;
  setPrice: (value: boolean) => void;
}

const ShopHeader = ({
  searchValue,
  setSearchValue,
  handleSearch,
  price,
  setPrice,
}: ShopHeaderProps) => {
  return (
    <JTImage
      src={getImageUrl('shop/headerBg.png')}
      alt="shopHeader"
      className="w-full h-[3.875rem] flex-shrink-0 pt-2"
      childrenClassName="flex items-center justify-between px-3"
    >
      <div className="flex items-center gap-1 ">
        <JTImage
          src={getImageUrl('shop/price.png')}
          alt="price"
          className="w-[4rem] h-[1.875rem] cursor-pointer"
          childrenClassName="flex items-center justify-end px-2"
          onClick={() => setPrice(!price)}
        >
          <JTImage
            src={getImageUrl('shop/icon.png')}
            alt="Icon"
            className={`w-[0.9375rem] h-[0.9375rem] duration-300 ${
              price ? "rotate-180" : ""
            }`}
          />
        </JTImage>

        {/* <JTImage
          src={BuyBtn}
          alt="buyBtn"
          className="w-[3.6875rem] h-[1.875rem]"
        /> */}
      </div>
      <div className="flex w-[9.375rem]">
        <BaseSearch
          value={searchValue}
          onChange={(value) => setSearchValue(value)}
          onSearch={handleSearch}
          placeholder="关键字检索"
        />
      </div>
    </JTImage>
  );
};
export default ShopHeader;
