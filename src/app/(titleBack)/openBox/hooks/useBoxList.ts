'use client'
import { serverBoxDetail, serverBoxList } from "../server/api";
import { OpenBoxListData } from "../server/type";
import useSWR from "swr";

const useBoxList = () => {
  const fetcher = async (): Promise<OpenBoxListData[] | null> => {
    try {
      const res = await serverBoxList();
      if (res.code === 0 && res.body) {
        return res.body.data;
      }
      throw new Error(res.message || "Failed to fetch user info");
    } catch (error) {
      throw error;
    }
  };

  const {
    isLoading,
    mutate,
    data: boxList,
  } = useSWR(`/api/box/category/list?category=index`, fetcher, {
    revalidateOnFocus: false,
    shouldRetryOnError: false,
    onSuccess: (data) => {},
  });
  return {
    boxList: boxList || [],
    isLoading,
    mutate,
  };
};
export default useBoxList;
