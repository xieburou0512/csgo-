"use client";
import Link from "next/link";
import useRollRoomList from "../hooks/useRollRoomList";
import RoleItem from "./RoleItem";

interface FilterParams {
  official?: 1 | 2;
  state?: 11;
  ever_joined?: 1;
  search?: string;
}

interface RollListProps {
  filters?: FilterParams;
}

const RollList = ({ filters }: RollListProps) => {
  const { data, isLoading, error } = useRollRoomList(filters);
  
  return (
    <div className="w-full flex gap-2 flex-col pt-2">
      {isLoading && (
        <div className="w-full text-center py-4 text-gray-400">
          搜索中...
        </div>
      )}
      {data?.map((item, index) => {
        return (
          <Link key={index} href={`/roll/${item.uid}`}>
            <RoleItem type={item.official} data={item} />
          </Link>
        );
      })}
      {!isLoading && data?.length === 0 && (
        <div className="w-full text-center py-8 text-gray-400">
          没有找到相关房间
        </div>
      )}
    </div>
  );
};
export default RollList;
