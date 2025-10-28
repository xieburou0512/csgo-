"use client";

import { useState, useEffect } from "react";
import RollHeader from "./components/RollHeader";
import RollList from "./components/RollList";

interface FilterParams {
  official?: 1 | 2;
  state?: 11;
  ever_joined?: 1;
  search?: string;
}

const RollPage = () => {
  const [filters, setFilters] = useState<FilterParams>({});

  const handleFilterChange = (newFilters: FilterParams) => {
    setFilters(newFilters);
  };

  // 初始化时触发默认筛选（所有 + 全部）
  useEffect(() => {
    handleFilterChange({});
  }, []);

  return (
    <div className="w-full h-full flex flex-col px-4 text-[#C3C3C3]">
      <RollHeader onFilterChange={handleFilterChange} />
      <RollList filters={filters} />
    </div>
  );
};
export default RollPage;
