import useSWR from "swr";
import { getRechargeList, userPayWay } from "../server/api";

export default function useRecharge() {
  const fetcher = async (): Promise<any | null> => {
    try {
      const res = await getRechargeList();
      if (res.code === 0 && res.body) {
        return res.body;
      }
      throw new Error(res.message || "Failed to fetch user info");
    } catch (error) {
      throw error;
    }
  };

  const { isLoading, mutate, data } = useSWR("/charge/config/list", fetcher, {
    revalidateOnFocus: false,
    shouldRetryOnError: false,
  });
  const fetcher2 = async (): Promise<any | null> => {
    try {
      const res = await userPayWay();
      if (res.success && res.data) {
        return res.data;
      }
      throw new Error("Failed to fetch user info");
    } catch (error) {
      throw error;
    }
  };

  const {
    isLoading: isLoading2,
    mutate: mutate2,
    data: data2,
  } = useSWR("/dapi/paychannel/enabled/list", fetcher2, {
    revalidateOnFocus: false,
    shouldRetryOnError: false,
  });

  return {
    data,
    mutate,
    payList: data2,
    mutate2,
  };
}
