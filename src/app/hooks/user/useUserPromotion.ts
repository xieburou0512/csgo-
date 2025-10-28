import useSWR from "swr";
import { useUserStore } from "./store";
import { serverShareCode, serverUserInfo } from "./server";
import { ShareCodeType, UserInfo } from "./type";

export default function useUserPromotion() {
  const fetcher = async (): Promise<ShareCodeType | null> => {
    try {
      const res = await serverShareCode();
      if (res.code === 0 && res.body) {
        return res.body;
      }
      throw new Error(res.message || "Failed to fetch user info");
    } catch (error) {
      throw error;
    }
  };

  const token =
    typeof window !== "undefined" ? window.localStorage.getItem("token") : null;

  const { isLoading, mutate, data } = useSWR(
    token ? `/promotion/user/info?token=${token}` : null,
    fetcher,
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
    }
  );

  return {
    data,
    isLoading: !!token && isLoading,
    mutate,
  };
}
