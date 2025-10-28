import useSWR from "swr";
import { useUserStore } from "./store";
import { serverUserInfo } from "./server";
import { UserInfo } from "./type";

export default function useUserInfo() {
  const { userInfo, setUserInfo } = useUserStore();

  const fetcher = async (): Promise<UserInfo | null> => {
    try {
      const res = await serverUserInfo();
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

  const { isLoading,mutate } = useSWR(token ? "userInfo" : null, fetcher, {
    revalidateOnFocus: false,
    shouldRetryOnError: false,
    onSuccess: (data) => {
      setUserInfo(data);
    },
  });

  return {
    userInfo,
    isLoggedIn: !!userInfo,
    isLoading: !!token && isLoading,
    mutate,
  };
}
