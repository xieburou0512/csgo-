"use client";
import ShopHeader from "./components/ShopHeader";
import ShopList from "./components/ShopList";
import { useState } from "react";
import useShopList from "./hooks/useShopList";

const ShopPage = () => {
  const [searchValue, setSearchValue] = useState("");
  const [price, setPrice] = useState(false);
  
  const handleSearch = () => {
  };
  
  const { 
    shopList, 
    isLoading, 
    loadingMore, 
    hasMore, 
    scrollRef 
  } = useShopList({
    order: price ? "price" : "-price",
    pageSize: 15,
    search: searchValue,
  });

  return (
    <div className="flex flex-col h-full px-4 gap-5">
      <ShopHeader
        searchValue={searchValue}
        setSearchValue={setSearchValue}
        handleSearch={handleSearch}
        price={price}
        setPrice={setPrice}
      />
      <ShopList 
        shopList={shopList || []} 
        isLoading={isLoading}
        loadingMore={loadingMore}
        hasMore={hasMore}
        scrollRef={scrollRef}
      />
    </div>
  );
};

export default ShopPage;
