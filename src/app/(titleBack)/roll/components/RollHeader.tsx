"use client";

import { useState, useEffect } from "react";
import { useDebounce } from "ahooks";
import JTImage from "~/src/app/components/JTImage";
import BaseSelect from "~/src/app/components/BaseSelect";
import BaseSearch from "~/src/app/components/BaseSearch";
import { showRoleModal } from "./RoleModal";
import getImageUrl from "~/src/utils/image";

const TabList = [
  {
    name: "所有",
    id: 1,
  },
  {
    name: "已结束",
    id: 2,
  },
  {
    name: "参与记录",
    id: 3,
  },
];

const SelectOption = [
  {
    value: 0,
    name: "全部",
    id: 1,
  },
  {
    value: 1,
    name: "主播",
    id: 2,
  },
  {
    value: 2,
    name: "官方",
    id: 3,
  },
];

interface RollHeaderProps {
  onFilterChange?: (filters: {
    official?: 1 | 2;
    state?: 11;
    ever_joined?: 1;
    search?: string;
  }) => void;
}

const RollHeader = ({ onFilterChange }: RollHeaderProps) => {
  const [activeTab, setActiveTab] = useState(1);
  const [selectValue, setSelectValue] = useState(0);
  const [searchValue, setSearchValue] = useState("");

  // 使用 ahooks 的 useDebounce 实现防抖搜索，延迟 500ms
  const debouncedSearchValue = useDebounce(searchValue, { wait: 500 });

  const handleTabChange = (tabId: number) => {
    setActiveTab(tabId);
    updateFilters(selectValue, tabId, debouncedSearchValue);
  };

  const handleSelectChange = (value: number) => {
    setSelectValue(value);
    updateFilters(value, activeTab, debouncedSearchValue);
  };

  const updateFilters = (officialValue: number, tabValue: number, searchText?: string) => {
    const filters: {
      official?: 1 | 2;
      state?: 11;
      ever_joined?: 1;
      search?: string;
    } = {};

    // 1. official 控制：0=全部，1=主播，2=官方
    if (officialValue === 1) {
      filters.official = 1; // 主播
    } else if (officialValue === 2) {
      filters.official = 2; // 官方
    }
    // 不传 official 就是全部

    // 2. state 控制：tab=2(已结束) 时为 11
    if (tabValue === 2) {
      filters.state = 11;
    }

    // 3. ever_joined 控制：tab=3(参与记录) 时为 1
    if (tabValue === 3) {
      filters.ever_joined = 1;
    }

    // 4. search 控制：有搜索内容时传递
    if (searchText && searchText.trim()) {
      filters.search = searchText.trim();
    }

    onFilterChange?.(filters);
  };

  // 当防抖后的搜索值改变时，触发筛选更新
  useEffect(() => {
    updateFilters(selectValue, activeTab, debouncedSearchValue);
  }, [debouncedSearchValue]);

  const handleSearch = () => {
    // 点击搜索按钮时立即触发搜索（跳过防抖）
    updateFilters(selectValue, activeTab, searchValue);
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          {TabList.map((item) => {
            return (
              <div
                key={item.id}
                className="flex items-center justify-center cursor-pointer text-xs"
                onClick={() => handleTabChange(item.id)}
              >
                <JTImage
                  src={activeTab === item.id ? getImageUrl('roll/tab_active.png') : getImageUrl('roll/tab.png')}
                  alt="tab"
                  className="w-[5.1875rem] h-[2.5rem]"
                />
                <span className=" absolute">{item.name}</span>
              </div>
            );
          })}
        </div>
        {/* <JTImage
          src={getImageUrl('roll/role.png')}
          alt="role"
          className="w-[3.625rem] h-[1.625rem] cursor-pointer"
          onClick={() => showRoleModal()}
        /> */}
      </div>
      <div className="flex items-center justify-between mt-2">
        <BaseSelect
          options={SelectOption}
          value={selectValue}
          onChange={handleSelectChange}
        />
        <BaseSearch
          value={searchValue}
          onChange={(value) => setSearchValue(value)}
          onSearch={handleSearch}
        />
      </div>
    </>
  );
};
export default RollHeader;
